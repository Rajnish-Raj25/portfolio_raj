import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Article } from "./article.entity";
import { Experience } from "./experience.entity";
import { Project } from "./project.entity";
import { Skill } from "./skill.entity";

export type SocialLinks = {
  github?: string;
  linkedin?: string;
};

@Entity({ name: "profiles" })
@Index("UQ_profiles_email", ["email"], { unique: true })
export class Profile {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 120 })
  name!: string;

  @Column({ type: "varchar", length: 160 })
  title!: string;

  @Column({ type: "varchar", length: 254 })
  email!: string;

  @Column({ type: "varchar", length: 40, nullable: true })
  phone!: string | null;

  @Column({ type: "varchar", length: 120 })
  location!: string;

  @Column({ type: "text" })
  summary!: string;

  @Column({ name: "social_links", type: "jsonb", default: () => "'{}'::jsonb" })
  socialLinks!: SocialLinks;

  @OneToMany(() => Experience, (experience) => experience.profile)
  experiences!: Experience[];

  @OneToMany(() => Project, (project) => project.profile)
  projects!: Project[];

  @OneToMany(() => Skill, (skill) => skill.profile)
  skills!: Skill[];

  @OneToMany(() => Article, (article) => article.author)
  articles!: Article[];

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
