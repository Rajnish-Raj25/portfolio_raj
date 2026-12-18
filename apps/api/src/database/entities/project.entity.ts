import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { AnalyticsEvent } from "./analytics-event.entity";
import { Experience } from "./experience.entity";
import { Profile } from "./profile.entity";
import { Skill } from "./skill.entity";

export enum ProjectStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  IN_PROGRESS = "in_progress",
}

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption?: string;
};

@Entity({ name: "projects" })
@Index("UQ_projects_slug", ["slug"], { unique: true })
@Index("IDX_projects_profile_status_order", ["profile", "status", "sortOrder"])
export class Project {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Profile, (profile) => profile.projects, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "profile_id" })
  profile!: Profile;

  @Column({ type: "varchar", length: 140 })
  slug!: string;

  @Column({ type: "varchar", length: 180 })
  name!: string;

  @Column({ type: "varchar", length: 180 })
  category!: string;

  @Column({ name: "short_description", type: "varchar", length: 500 })
  shortDescription!: string;

  @Column({ type: "text" })
  overview!: string;

  @Column({ name: "problem_statement", type: "text" })
  problemStatement!: string;

  @Column({ type: "text" })
  solution!: string;

  @Column({ name: "technical_challenges", type: "jsonb", default: () => "'[]'::jsonb" })
  technicalChallenges!: string[];

  @Column({ name: "engineering_decisions", type: "jsonb", default: () => "'[]'::jsonb" })
  engineeringDecisions!: string[];

  @Column({ type: "jsonb", default: () => "'[]'::jsonb" })
  screenshots!: ProjectScreenshot[];

  @Column({ name: "github_url", type: "varchar", length: 2048, nullable: true })
  githubUrl!: string | null;

  @Column({ name: "demo_url", type: "varchar", length: 2048, nullable: true })
  demoUrl!: string | null;

  @Column({
    type: "enum",
    enum: ProjectStatus,
    enumName: "project_status_enum",
    default: ProjectStatus.DRAFT,
  })
  status!: ProjectStatus;

  @Column({ name: "sort_order", type: "smallint", default: 0 })
  sortOrder!: number;

  @ManyToMany(() => Skill, (skill) => skill.projects)
  @JoinTable({
    name: "project_skills",
    joinColumn: { name: "project_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "skill_id", referencedColumnName: "id" },
  })
  skills!: Skill[];

  @OneToMany(() => Experience, (experience) => experience.project)
  experiences!: Experience[];

  @OneToMany(() => AnalyticsEvent, (event) => event.project)
  analyticsEvents!: AnalyticsEvent[];

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
