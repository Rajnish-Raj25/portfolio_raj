import "reflect-metadata";
import { resolve } from "node:path";
import { config } from "dotenv";
import { hash } from "bcryptjs";
import { isEmail } from "class-validator";
import { AppDataSource } from "./data-source";
import { AdminUser, AdminUserRole } from "./entities";

config({ path: resolve(__dirname, "../../../../.env") });

async function provisionAdmin(): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !isEmail(email)) {
    throw new Error("Set a valid ADMIN_EMAIL before provisioning an admin.");
  }
  if (
    !password ||
    password.length < 12 ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    throw new Error(
      "ADMIN_PASSWORD must be at least 12 characters and no more than 72 UTF-8 bytes.",
    );
  }

  await AppDataSource.initialize();

  try {
    const repository = AppDataSource.getRepository(AdminUser);
    const existing = await repository.findOneBy({ email });
    const admin = Object.assign(existing ?? new AdminUser(), {
      email,
      passwordHash: await hash(password, 12),
      role: AdminUserRole.ADMIN,
      isActive: true,
    });

    await repository.save(admin);
    console.info(`Admin account provisioned for ${email}.`);
  } finally {
    await AppDataSource.destroy();
  }
}

void provisionAdmin().catch((error: unknown) => {
  console.error("Admin account provisioning failed.", error);
  process.exitCode = 1;
});
