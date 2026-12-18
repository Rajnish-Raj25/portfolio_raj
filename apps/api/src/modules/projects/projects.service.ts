import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { In, Repository } from "typeorm";
import { Project, ProjectStatus } from "../../database/entities";
import { ProfileService } from "../profile/profile.service";

const publicStatuses = [ProjectStatus.PUBLISHED, ProjectStatus.IN_PROGRESS];

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private readonly projects: Repository<Project>,
    private readonly profileService: ProfileService,
  ) {}

  async getPublicProjects() {
    const profileId = await this.profileService.getProfileId();
    const projects = await this.projects.find({
      where: { profile: { id: profileId }, status: In(publicStatuses) },
      relations: { skills: true },
      order: { sortOrder: "ASC", name: "ASC" },
    });

    return projects.map((project) => this.toPublicProject(project));
  }

  async getPublicProject(slug: string) {
    const profileId = await this.profileService.getProfileId();
    const project = await this.projects.findOne({
      where: { profile: { id: profileId }, slug, status: In(publicStatuses) },
      relations: { skills: true },
    });

    if (!project) {
      throw new NotFoundException("Project not found.");
    }

    return this.toPublicProject(project);
  }

  private toPublicProject(project: Project) {
    return {
      slug: project.slug,
      name: project.name,
      category: project.category,
      shortDescription: project.shortDescription,
      overview: project.overview,
      problemStatement: project.problemStatement,
      solution: project.solution,
      technicalChallenges: project.technicalChallenges,
      engineeringDecisions: project.engineeringDecisions,
      screenshots: project.screenshots,
      githubUrl: project.githubUrl,
      demoUrl: project.demoUrl,
      status: project.status,
      skills: project.skills.map((skill) => skill.name),
    };
  }
}
