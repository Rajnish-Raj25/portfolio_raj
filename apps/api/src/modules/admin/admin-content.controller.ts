import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  UseGuards,
} from "@nestjs/common";
import { AdminUserRole } from "../../database/entities";
import { AdminAuthGuard } from "./auth/admin-auth.guard";
import {
  AdminRoles,
  AdminRolesGuard,
} from "./auth/admin-roles.guard";
import {
  UpdateAdminProfileDto,
  UpsertAdminArticleDto,
  UpsertAdminExperienceDto,
  UpsertAdminProjectDto,
  UpsertAdminSkillDto,
} from "./dto/admin-content.dto";
import { AdminContentService } from "./admin-content.service";

@Controller("admin")
@UseGuards(AdminAuthGuard, AdminRolesGuard)
@AdminRoles(AdminUserRole.ADMIN, AdminUserRole.EDITOR)
export class AdminContentController {
  constructor(private readonly content: AdminContentService) {}

  @Get("profile")
  getProfile() {
    return this.content.getProfile();
  }

  @Put("profile")
  updateProfile(@Body() dto: UpdateAdminProfileDto) {
    return this.content.updateProfile(dto);
  }

  @Get("projects")
  listProjects() {
    return this.content.listProjects();
  }

  @Post("projects")
  createProject(@Body() dto: UpsertAdminProjectDto) {
    return this.content.createProject(dto);
  }

  @Put("projects/:id")
  updateProject(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpsertAdminProjectDto,
  ) {
    return this.content.updateProject(id, dto);
  }

  @Delete("projects/:id")
  deleteProject(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.content.deleteProject(id);
  }

  @Get("experiences")
  listExperiences() {
    return this.content.listExperiences();
  }

  @Post("experiences")
  createExperience(@Body() dto: UpsertAdminExperienceDto) {
    return this.content.createExperience(dto);
  }

  @Put("experiences/:id")
  updateExperience(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpsertAdminExperienceDto,
  ) {
    return this.content.updateExperience(id, dto);
  }

  @Delete("experiences/:id")
  deleteExperience(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.content.deleteExperience(id);
  }

  @Get("skills")
  listSkills() {
    return this.content.listSkills();
  }

  @Post("skills")
  createSkill(@Body() dto: UpsertAdminSkillDto) {
    return this.content.createSkill(dto);
  }

  @Put("skills/:id")
  updateSkill(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpsertAdminSkillDto,
  ) {
    return this.content.updateSkill(id, dto);
  }

  @Delete("skills/:id")
  deleteSkill(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.content.deleteSkill(id);
  }

  @Get("articles")
  listArticles() {
    return this.content.listArticles();
  }

  @Post("articles")
  createArticle(@Body() dto: UpsertAdminArticleDto) {
    return this.content.createArticle(dto);
  }

  @Put("articles/:id")
  updateArticle(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpsertAdminArticleDto,
  ) {
    return this.content.updateArticle(id, dto);
  }

  @Delete("articles/:id")
  deleteArticle(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.content.deleteArticle(id);
  }
}
