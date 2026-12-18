import {
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectRepository } from "@nestjs/typeorm";
import { compare, hash } from "bcryptjs";
import { JwtService } from "@nestjs/jwt";
import { randomBytes } from "node:crypto";
import { Repository } from "typeorm";
import { AdminUser, AdminUserRole } from "../../../database/entities";
import { AdminLoginDto } from "./dto/admin-login.dto";

type AdminSession = {
  sub: string;
  role: AdminUserRole;
};

@Injectable()
export class AdminAuthService {
  private readonly dummyPasswordHash = hash(
    randomBytes(32).toString("hex"),
    12,
  );

  constructor(
    @InjectRepository(AdminUser)
    private readonly admins: Repository<AdminUser>,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async authenticate(credentials: AdminLoginDto): Promise<AdminUser> {
    const admin = await this.admins.findOneBy({
      email: credentials.email,
      isActive: true,
    });

    const passwordHash = admin
      ? admin.passwordHash
      : await this.dummyPasswordHash;
    const passwordMatches =
      Buffer.byteLength(credentials.password, "utf8") <= 72 &&
      (await compare(credentials.password, passwordHash));

    if (!admin || !passwordMatches) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    return admin;
  }

  async createSession(admin: AdminUser): Promise<string> {
    return this.jwt.signAsync(
      { sub: admin.id, role: admin.role } satisfies AdminSession,
      { secret: this.getJwtSecret(), expiresIn: "8h" },
    );
  }

  async verifySession(token: string): Promise<AdminUser> {
    const secret = this.getJwtSecret();
    let session: AdminSession;
    try {
      session = await this.jwt.verifyAsync<AdminSession>(token, {
        secret,
      });
    } catch {
      throw new UnauthorizedException("Admin session is invalid or expired.");
    }

    if (
      typeof session.sub !== "string" ||
      !Object.values(AdminUserRole).includes(session.role)
    ) {
      throw new UnauthorizedException("Admin session is invalid or expired.");
    }

    const admin = await this.admins.findOneBy({
      id: session.sub,
      isActive: true,
    });

    if (!admin || admin.role !== session.role) {
      throw new UnauthorizedException("Admin session is invalid or expired.");
    }

    return admin;
  }

  assertRequestOrigin(origin: string | undefined): void {
    const configuredOrigin = this.config.get<string>("CORS_ORIGIN");
    if (!configuredOrigin || origin !== configuredOrigin) {
      throw new UnauthorizedException("Invalid request origin.");
    }
  }

  private getJwtSecret(): string {
    const secret = this.config.get<string>("JWT_SECRET");
    if (!secret || secret.length < 32) {
      throw new InternalServerErrorException(
        "JWT_SECRET must be configured with at least 32 characters.",
      );
    }

    return secret;
  }
}
