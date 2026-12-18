import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Skill } from "../../database/entities";
import { ProfileService } from "../profile/profile.service";

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skill)
    private readonly skills: Repository<Skill>,
    private readonly profileService: ProfileService,
  ) {}

  async getPublicSkills() {
    const profileId = await this.profileService.getProfileId();
    const skills = await this.skills.find({
      where: { profile: { id: profileId } },
      select: { name: true, category: true, sortOrder: true },
      order: { sortOrder: "ASC", category: "ASC" },
    });

    return skills.map(({ name, category }) => ({ name, category }));
  }
}
