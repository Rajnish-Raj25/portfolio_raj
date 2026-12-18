import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import { Throttle, ThrottlerGuard } from "@nestjs/throttler";
import { AdminUserRole } from "../../../database/entities";
import {
  AdminRequest,
  ADMIN_SESSION_COOKIE,
  HeaderResponse,
} from "./admin-auth.types";
import { AdminAuthGuard } from "./admin-auth.guard";
import { AdminAuthService } from "./admin-auth.service";
import { AdminLoginDto } from "./dto/admin-login.dto";

const cookieMaxAgeSeconds = 8 * 60 * 60;

function sessionCookie(token: string, secure: boolean) {
  return [
    `${ADMIN_SESSION_COOKIE}=${token}`,
    "HttpOnly",
    "SameSite=Lax",
    "Path=/api/v1/admin",
    `Max-Age=${cookieMaxAgeSeconds}`,
    ...(secure ? ["Secure"] : []),
  ].join("; ");
}

@Controller("admin/auth")
export class AdminAuthController {
  constructor(private readonly authService: AdminAuthService) {}

  @Post("login")
  @HttpCode(HttpStatus.OK)
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 5, ttl: 900_000 } })
  async login(
    @Body() credentials: AdminLoginDto,
    @Req() request: AdminRequest,
    @Res({ passthrough: true }) response: HeaderResponse,
  ) {
    this.authService.assertRequestOrigin(request.headers.origin);
    const admin = await this.authService.authenticate(credentials);
    const token = await this.authService.createSession(admin);
    const secure = process.env.NODE_ENV === "production";

    response.setHeader("Set-Cookie", sessionCookie(token, secure));
    return this.toPublicAdmin(admin);
  }

  @Post("logout")
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AdminAuthGuard)
  logout(
    @Req() request: AdminRequest,
    @Res({ passthrough: true }) response: HeaderResponse,
  ) {
    this.authService.assertRequestOrigin(request.headers.origin);
    response.setHeader(
      "Set-Cookie",
      [
        `${ADMIN_SESSION_COOKIE}=`,
        "HttpOnly",
        "SameSite=Lax",
        "Path=/api/v1/admin",
        "Max-Age=0",
        "Expires=Thu, 01 Jan 1970 00:00:00 GMT",
        ...(process.env.NODE_ENV === "production" ? ["Secure"] : []),
      ].join("; "),
    );
  }

  @Get("me")
  @UseGuards(AdminAuthGuard)
  getCurrentAdmin(@Req() request: AdminRequest) {
    return this.toPublicAdmin(request.adminUser!);
  }

  private toPublicAdmin(admin: {
    id: string;
    email: string;
    role: AdminUserRole;
  }) {
    return { id: admin.id, email: admin.email, role: admin.role };
  }
}
