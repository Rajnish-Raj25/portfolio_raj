import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Experience } from "../../database/entities";
import { ProfileModule } from "../profile/profile.module";
import { ExperiencesController } from "./experiences.controller";
import { ExperiencesService } from "./experiences.service";

@Module({
  imports: [TypeOrmModule.forFeature([Experience]), ProfileModule],
  controllers: [ExperiencesController],
  providers: [ExperiencesService],
})
export class ExperiencesModule {}
