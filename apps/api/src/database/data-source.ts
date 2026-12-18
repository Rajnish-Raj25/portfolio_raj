import "reflect-metadata";
import { resolve } from "node:path";
import { config } from "dotenv";
import { DataSource } from "typeorm";
import { CreatePortfolioSchema1766000000000 } from "./migrations/1766000000000-CreatePortfolioSchema";
import {
  AdminUser,
  AnalyticsEvent,
  Article,
  ContactSubmission,
  Experience,
  Profile,
  Project,
  Skill,
} from "./entities";

config({ path: resolve(__dirname, "../../../../.env") });

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL,
  ssl:
    process.env.DATABASE_SSL === "true"
      ? { rejectUnauthorized: true }
      : false,
  synchronize: false,
  migrationsRun: false,
  migrationsTableName: "migrations",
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
  migrations: [CreatePortfolioSchema1766000000000],
});
