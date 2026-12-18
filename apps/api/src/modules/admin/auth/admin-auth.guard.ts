import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { AdminRequest, ADMIN_SESSION_COOKIE } from "./admin-auth.types";
import { AdminAuthService } from "./admin-auth.service";

function getCookieValue(header: string | undefined, name: string) {
  const cookie = header
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));

  return cookie?.slice(name.length + 1);
}

@Injectable()
export class AdminAuthGuard implements CanActivate {
  constructor(private readonly authService: AdminAuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AdminRequest>();
    const token = getCookieValue(
      request.headers.cookie,
      ADMIN_SESSION_COOKIE,
    );

    if (!token) {
      throw new UnauthorizedException("Admin authentication is required.");
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      this.authService.assertRequestOrigin(request.headers.origin);
    }

    request.adminUser = await this.authService.verifySession(token);
    return true;
  }
}
