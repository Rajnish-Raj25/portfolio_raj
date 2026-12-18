import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Profile } from "../../database/entities";

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Profile)
    private readonly profiles: Repository<Profile>,
  ) {}

  async getPublicProfile() {
    const profile = await this.profiles.findOne({
      where: {},
      select: {
        name: true,
        title: true,
        email: true,
        location: true,
        summary: true,
        socialLinks: true,
      },
      order: { createdAt: "ASC" },
    });

    if (!profile) {
      throw new NotFoundException("Portfolio profile has not been configured.");
    }

    return {
      name: profile.name,
      title: profile.title,
      email: profile.email,
      location: profile.location,
      summary: profile.summary,
      socialLinks: profile.socialLinks,
    };
  }

  async getProfileId() {
    const profile = await this.profiles.findOne({
      where: {},
      select: { id: true },
      order: { createdAt: "ASC" },
    });

    if (!profile) {
      throw new NotFoundException("Portfolio profile has not been configured.");
    }

    return profile.id;
  }
}
