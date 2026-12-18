import {
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Body,
  Query,
  UseGuards,
} from "@nestjs/common";
import { AdminUserRole } from "../../database/entities";
import { AdminAuthGuard } from "./auth/admin-auth.guard";
import {
  AdminRoles,
  AdminRolesGuard,
} from "./auth/admin-roles.guard";
import { AdminContentService } from "./admin-content.service";
import { UpdateContactSubmissionStatusDto } from "./dto/admin-content.dto";

@Controller("admin/contact-submissions")
@UseGuards(AdminAuthGuard, AdminRolesGuard)
@AdminRoles(AdminUserRole.ADMIN)
export class AdminContactController {
  constructor(private readonly content: AdminContentService) {}

  @Get()
  list(
    @Query("limit", new DefaultValuePipe(50), ParseIntPipe) limit: number,
  ) {
    return this.content.listContactSubmissions(limit);
  }

  @Patch(":id")
  updateStatus(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateContactSubmissionStatusDto,
  ) {
    return this.content.updateContactSubmissionStatus(id, dto);
  }
}
