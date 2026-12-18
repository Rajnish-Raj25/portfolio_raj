import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AdminUser } from "../../../database/entities";
import { AdminAuthController } from "./admin-auth.controller";
import { AdminAuthGuard } from "./admin-auth.guard";
import { AdminAuthService } from "./admin-auth.service";
import { AdminRolesGuard } from "./admin-roles.guard";

@Module({
  imports: [
    JwtModule.register({}),
    TypeOrmModule.forFeature([AdminUser]),
  ],
  controllers: [AdminAuthController],
  providers: [AdminAuthService, AdminAuthGuard, AdminRolesGuard],
  exports: [AdminAuthGuard, AdminAuthService, AdminRolesGuard],
})
export class AdminAuthModule {}
