require("reflect-metadata");

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { JwtService } = require("@nestjs/jwt");
const { UnauthorizedException } = require("@nestjs/common");
const { hash } = require("bcryptjs");
const { AdminUserRole } = require("../dist/database/entities/admin-user.entity.js");
const { AdminAuthService } = require("../dist/modules/admin/auth/admin-auth.service.js");

const jwtSecret = "test-only-admin-signing-secret-with-32-bytes";
const password = "test-password-123";

async function createService(overrides = {}) {
  const admin = {
    id: "c65ff559-e300-4e31-8e4a-525ad1811567",
    email: "admin@example.com",
    passwordHash: await hash(password, 4),
    role: AdminUserRole.ADMIN,
    isActive: true,
  };
  const repository = {
    findOneBy: async (where) => {
      if (overrides.inactive) {
        return null;
      }
      if (where.email || where.id) {
        return admin;
      }
      return null;
    },
  };

  return {
    admin,
    service: new AdminAuthService(
      repository,
      new JwtService(),
      { get: () => jwtSecret },
    ),
  };
}

test("admin login issues a session that resolves to the active database user", async () => {
  const { admin, service } = await createService();
  const authenticated = await service.authenticate({ email: admin.email, password });
  const token = await service.createSession(authenticated);
  const currentUser = await service.verifySession(token);

  assert.equal(currentUser.id, admin.id);
  assert.equal(currentUser.role, AdminUserRole.ADMIN);
});

test("admin login rejects invalid credentials without exposing account state", async () => {
  const { service } = await createService({ inactive: true });

  await assert.rejects(
    service.authenticate({ email: "unknown@example.com", password }),
    (error) =>
      error instanceof UnauthorizedException &&
      error.message === "Invalid email or password.",
  );
});
