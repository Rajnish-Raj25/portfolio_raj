import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import {
  Article,
  ContactSubmission,
  Experience,
  Profile,
  Project,
  Skill,
} from "../../database/entities";
import { ProfileModule } from "../profile/profile.module";
import { AnalyticsModule } from "../analytics/analytics.module";
import { AdminAuthModule } from "./auth/admin-auth.module";
import { AdminAnalyticsController } from "./admin-analytics.controller";
import { AdminContentController } from "./admin-content.controller";
import { AdminContactController } from "./admin-contact.controller";
import { AdminContentService } from "./admin-content.service";

@Module({
  imports: [
    AdminAuthModule,
    AnalyticsModule,
    ProfileModule,
    TypeOrmModule.forFeature([
      Profile,
      Project,
      Experience,
      Skill,
      Article,
      ContactSubmission,
    ]),
  ],
  controllers: [
    AdminContentController,
    AdminContactController,
    AdminAnalyticsController,
  ],
  providers: [AdminContentService],
})
export class AdminModule {}
