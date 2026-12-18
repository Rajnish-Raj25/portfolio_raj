import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ThrottlerModule } from "@nestjs/throttler";
import { resolve } from "node:path";
import {
  AdminUser,
  AnalyticsEvent,
  Article,
  ContactSubmission,
  Experience,
  Profile,
  Project,
  Skill,
} from "./database/entities";
import { ArticlesModule } from "./modules/articles/articles.module";
import { AnalyticsModule } from "./modules/analytics/analytics.module";
import { AdminModule } from "./modules/admin/admin.module";
import { ContactModule } from "./modules/contact/contact.module";
import { ExperiencesModule } from "./modules/experiences/experiences.module";
import { ProfileModule } from "./modules/profile/profile.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { SkillsModule } from "./modules/skills/skills.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: resolve(__dirname, "../../../.env"),
    }),
    ThrottlerModule.forRoot([{ ttl: 900_000, limit: 5 }]),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres" as const,
        url: config.getOrThrow<string>("DATABASE_URL"),
        ssl:
          config.get<string>("DATABASE_SSL") === "true"
            ? { rejectUnauthorized: true }
            : false,
        entities: [
          Profile,
          Experience,
          Project,
          Skill,
          Article,
          ContactSubmission,
          AnalyticsEvent,
          AdminUser,
        ],
        synchronize: false,
        migrationsRun: false,
        migrationsTableName: "migrations",
        logging: config.get<string>("DB_LOGGING") === "true",
      }),
    }),
    ProfileModule,
    ProjectsModule,
    ExperiencesModule,
    SkillsModule,
    ArticlesModule,
    AnalyticsModule,
    ContactModule,
    AdminModule,
  ],
})
export class AppModule {}
