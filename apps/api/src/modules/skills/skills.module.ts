import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Skill } from "../../database/entities";
import { ProfileModule } from "../profile/profile.module";
import { SkillsController } from "./skills.controller";
import { SkillsService } from "./skills.service";

@Module({
  imports: [TypeOrmModule.forFeature([Skill]), ProfileModule],
  controllers: [SkillsController],
  providers: [SkillsService],
})
export class SkillsModule {}
