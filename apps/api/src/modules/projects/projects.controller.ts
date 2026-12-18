import { Controller, Get, Param } from "@nestjs/common";
import { ProjectsService } from "./projects.service";

@Controller("projects")
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  getProjects() {
    return this.projectsService.getPublicProjects();
  }

  @Get(":slug")
  getProject(@Param("slug") slug: string) {
    return this.projectsService.getPublicProject(slug);
  }
}
