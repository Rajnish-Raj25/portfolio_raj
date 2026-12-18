import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePortfolioSchema1766000000000 implements MigrationInterface {
  name = "CreatePortfolioSchema1766000000000";

  async up(queryRunner: QueryRunner): Promise<void> {
    const statements = [
      `CREATE TYPE "project_status_enum" AS ENUM ('draft', 'published', 'in_progress')`,
      `CREATE TYPE "article_status_enum" AS ENUM ('draft', 'published')`,
      `CREATE TYPE "contact_submission_status_enum" AS ENUM ('new', 'read', 'archived')`,
      `CREATE TYPE "analytics_event_type_enum" AS ENUM ('page_view', 'project_view', 'resume_download', 'contact_submission', 'cta_click')`,
      `CREATE TYPE "admin_user_role_enum" AS ENUM ('admin', 'editor')`,
      `CREATE TABLE "profiles" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" varchar(120) NOT NULL,
        "title" varchar(160) NOT NULL,
        "email" varchar(254) NOT NULL,
        "phone" varchar(40),
        "location" varchar(120) NOT NULL,
        "summary" text NOT NULL,
        "social_links" jsonb NOT NULL DEFAULT '{}'::jsonb,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_profiles" PRIMARY KEY ("id")
      )`,
      `CREATE UNIQUE INDEX "UQ_profiles_email" ON "profiles" ("email")`,
      `CREATE TABLE "projects" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "profile_id" uuid NOT NULL,
        "slug" varchar(140) NOT NULL,
        "name" varchar(180) NOT NULL,
        "category" varchar(180) NOT NULL,
        "short_description" varchar(500) NOT NULL,
        "overview" text NOT NULL,
        "problem_statement" text NOT NULL,
        "solution" text NOT NULL,
        "technical_challenges" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "engineering_decisions" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "screenshots" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "github_url" varchar(2048),
        "demo_url" varchar(2048),
        "status" "project_status_enum" NOT NULL DEFAULT 'draft',
        "sort_order" smallint NOT NULL DEFAULT 0,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_projects" PRIMARY KEY ("id"),
        CONSTRAINT "FK_projects_profile" FOREIGN KEY ("profile_id")
          REFERENCES "profiles"("id") ON DELETE CASCADE
      )`,
      `CREATE UNIQUE INDEX "UQ_projects_slug" ON "projects" ("slug")`,
      `CREATE INDEX "IDX_projects_profile_status_order"
        ON "projects" ("profile_id", "status", "sort_order")`,
      `CREATE TABLE "skills" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "profile_id" uuid NOT NULL,
        "name" varchar(120) NOT NULL,
        "category" varchar(80) NOT NULL,
        "sort_order" smallint NOT NULL DEFAULT 0,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_skills" PRIMARY KEY ("id"),
        CONSTRAINT "FK_skills_profile" FOREIGN KEY ("profile_id")
          REFERENCES "profiles"("id") ON DELETE CASCADE,
        CONSTRAINT "UQ_skills_profile_name" UNIQUE ("profile_id", "name"),
        CONSTRAINT "CHK_skills_name_nonempty" CHECK (length(btrim("name")) > 0)
      )`,
      `CREATE INDEX "IDX_skills_profile_category_order"
        ON "skills" ("profile_id", "category", "sort_order")`,
      `CREATE TABLE "experiences" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "profile_id" uuid NOT NULL,
        "project_id" uuid,
        "slug" varchar(120) NOT NULL,
        "company" varchar(180) NOT NULL,
        "role" varchar(140) NOT NULL,
        "location" varchar(120) NOT NULL,
        "project_name" varchar(180) NOT NULL,
        "start_date" date NOT NULL,
        "end_date" date,
        "summary" text NOT NULL,
        "highlights" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "sort_order" smallint NOT NULL DEFAULT 0,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_experiences" PRIMARY KEY ("id"),
        CONSTRAINT "FK_experiences_profile" FOREIGN KEY ("profile_id")
          REFERENCES "profiles"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_experiences_project" FOREIGN KEY ("project_id")
          REFERENCES "projects"("id") ON DELETE SET NULL,
        CONSTRAINT "UQ_experiences_slug" UNIQUE ("slug"),
        CONSTRAINT "CHK_experiences_date_order"
          CHECK ("end_date" IS NULL OR "end_date" >= "start_date")
      )`,
      `CREATE INDEX "IDX_experiences_profile_start"
        ON "experiences" ("profile_id", "start_date")`,
      `CREATE TABLE "project_skills" (
        "project_id" uuid NOT NULL,
        "skill_id" uuid NOT NULL,
        CONSTRAINT "PK_project_skills" PRIMARY KEY ("project_id", "skill_id"),
        CONSTRAINT "FK_project_skills_project" FOREIGN KEY ("project_id")
          REFERENCES "projects"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_project_skills_skill" FOREIGN KEY ("skill_id")
          REFERENCES "skills"("id") ON DELETE CASCADE
      )`,
      `CREATE INDEX "IDX_project_skills_skill" ON "project_skills" ("skill_id")`,
      `CREATE TABLE "experience_skills" (
        "experience_id" uuid NOT NULL,
        "skill_id" uuid NOT NULL,
        CONSTRAINT "PK_experience_skills" PRIMARY KEY ("experience_id", "skill_id"),
        CONSTRAINT "FK_experience_skills_experience" FOREIGN KEY ("experience_id")
          REFERENCES "experiences"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_experience_skills_skill" FOREIGN KEY ("skill_id")
          REFERENCES "skills"("id") ON DELETE CASCADE
      )`,
      `CREATE INDEX "IDX_experience_skills_skill" ON "experience_skills" ("skill_id")`,
      `CREATE TABLE "articles" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "author_id" uuid NOT NULL,
        "slug" varchar(180) NOT NULL,
        "title" varchar(240) NOT NULL,
        "excerpt" varchar(500) NOT NULL,
        "body" text,
        "tags" varchar[] NOT NULL DEFAULT '{}'::varchar[],
        "status" "article_status_enum" NOT NULL DEFAULT 'draft',
        "published_at" timestamptz,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_articles" PRIMARY KEY ("id"),
        CONSTRAINT "FK_articles_author" FOREIGN KEY ("author_id")
          REFERENCES "profiles"("id") ON DELETE CASCADE,
        CONSTRAINT "UQ_articles_slug" UNIQUE ("slug")
      )`,
      `CREATE INDEX "IDX_articles_status_published"
        ON "articles" ("status", "published_at")`,
      `CREATE TABLE "contact_submissions" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" varchar(120) NOT NULL,
        "email" varchar(254) NOT NULL,
        "company" varchar(180),
        "inquiry_type" varchar(80) NOT NULL,
        "subject" varchar(200) NOT NULL,
        "message" text NOT NULL,
        "status" "contact_submission_status_enum" NOT NULL DEFAULT 'new',
        "idempotency_key" varchar(128),
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_contact_submissions" PRIMARY KEY ("id")
      )`,
      `CREATE INDEX "IDX_contact_submissions_status_created"
        ON "contact_submissions" ("status", "created_at")`,
      `CREATE INDEX "IDX_contact_submissions_email_created"
        ON "contact_submissions" ("email", "created_at")`,
      `CREATE UNIQUE INDEX "UQ_contact_submissions_idempotency_key"
        ON "contact_submissions" ("idempotency_key")
        WHERE "idempotency_key" IS NOT NULL`,
      `CREATE TABLE "analytics_events" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "event_type" "analytics_event_type_enum" NOT NULL,
        "page_path" varchar(2048) NOT NULL,
        "project_id" uuid,
        "event_label" varchar(120),
        "created_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_analytics_events" PRIMARY KEY ("id"),
        CONSTRAINT "FK_analytics_events_project" FOREIGN KEY ("project_id")
          REFERENCES "projects"("id") ON DELETE SET NULL
      )`,
      `CREATE INDEX "IDX_analytics_events_created_at"
        ON "analytics_events" ("created_at")`,
      `CREATE INDEX "IDX_analytics_events_type_created"
        ON "analytics_events" ("event_type", "created_at")`,
      `CREATE TABLE "admin_users" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "email" varchar(254) NOT NULL,
        "password_hash" varchar(255) NOT NULL,
        "role" "admin_user_role_enum" NOT NULL DEFAULT 'admin',
        "is_active" boolean NOT NULL DEFAULT true,
        "last_login_at" timestamptz,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_admin_users" PRIMARY KEY ("id")
      )`,
      `CREATE UNIQUE INDEX "UQ_admin_users_email" ON "admin_users" ("email")`,
    ];

    for (const statement of statements) {
      await queryRunner.query(statement);
    }
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    const statements = [
      `DROP TABLE "admin_users"`,
      `DROP TABLE "analytics_events"`,
      `DROP TABLE "contact_submissions"`,
      `DROP TABLE "articles"`,
      `DROP TABLE "experience_skills"`,
      `DROP TABLE "project_skills"`,
      `DROP TABLE "experiences"`,
      `DROP TABLE "skills"`,
      `DROP TABLE "projects"`,
      `DROP TABLE "profiles"`,
      `DROP TYPE "admin_user_role_enum"`,
      `DROP TYPE "analytics_event_type_enum"`,
      `DROP TYPE "contact_submission_status_enum"`,
      `DROP TYPE "article_status_enum"`,
      `DROP TYPE "project_status_enum"`,
    ];

    for (const statement of statements) {
      await queryRunner.query(statement);
    }
  }
}
