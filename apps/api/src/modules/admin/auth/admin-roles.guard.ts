import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AdminUserRole } from "../../../database/entities";
import { AdminRequest } from "./admin-auth.types";

const ADMIN_ROLES_KEY = "admin-roles";

export const AdminRoles = (...roles: AdminUserRole[]) =>
  SetMetadata(ADMIN_ROLES_KEY, roles);

@Injectable()
export class AdminRolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const allowedRoles = this.reflector.getAllAndOverride<AdminUserRole[]>(
      ADMIN_ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!allowedRoles?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest<AdminRequest>();
    if (!request.adminUser || !allowedRoles.includes(request.adminUser.role)) {
      throw new ForbiddenException("Your admin role cannot perform this action.");
    }

    return true;
  }
}
