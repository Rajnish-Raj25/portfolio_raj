import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Experience } from "../../database/entities";
import { ProfileService } from "../profile/profile.service";

@Injectable()
export class ExperiencesService {
  constructor(
    @InjectRepository(Experience)
    private readonly experiences: Repository<Experience>,
    private readonly profileService: ProfileService,
  ) {}

  async getPublicExperiences() {
    const profileId = await this.profileService.getProfileId();
    const experiences = await this.experiences.find({
      where: { profile: { id: profileId } },
      relations: { project: true, skills: true },
      order: { sortOrder: "ASC", startDate: "DESC" },
    });

    return experiences.map((experience) => ({
      slug: experience.slug,
      company: experience.company,
      role: experience.role,
      location: experience.location,
      projectSlug: experience.project?.slug ?? null,
      projectName: experience.projectName,
      startDate: experience.startDate,
      endDate: experience.endDate,
      summary: experience.summary,
      highlights: experience.highlights,
      skills: experience.skills.map((skill) => skill.name),
    }));
  }
}
