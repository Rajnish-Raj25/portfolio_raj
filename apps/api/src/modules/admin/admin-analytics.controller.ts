import {
  Controller,
  DefaultValuePipe,
  Get,
  ParseIntPipe,
  Query,
  UseGuards,
} from "@nestjs/common";
import { AdminUserRole } from "../../database/entities";
import { AnalyticsService } from "../analytics/analytics.service";
import { AdminAuthGuard } from "./auth/admin-auth.guard";
import {
  AdminRoles,
  AdminRolesGuard,
} from "./auth/admin-roles.guard";

@Controller("admin/analytics")
@UseGuards(AdminAuthGuard, AdminRolesGuard)
@AdminRoles(AdminUserRole.ADMIN)
export class AdminAnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  @Get("overview")
  getOverview(
    @Query("days", new DefaultValuePipe(30), ParseIntPipe) days: number,
  ) {
    return this.analytics.getOverview(days);
  }
}
