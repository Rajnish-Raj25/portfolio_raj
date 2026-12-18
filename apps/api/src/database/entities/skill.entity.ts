import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Experience } from "./experience.entity";
import { Profile } from "./profile.entity";
import { Project } from "./project.entity";

@Entity({ name: "skills" })
@Index("UQ_skills_profile_name", ["profile", "name"], { unique: true })
@Index("IDX_skills_profile_category_order", ["profile", "category", "sortOrder"])
export class Skill {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Profile, (profile) => profile.skills, { onDelete: "CASCADE" })
  @JoinColumn({ name: "profile_id" })
  profile!: Profile;

  @Column({ type: "varchar", length: 120 })
  name!: string;

  @Column({ type: "varchar", length: 80 })
  category!: string;

  @Column({ name: "sort_order", type: "smallint", default: 0 })
  sortOrder!: number;

  @ManyToMany(() => Project, (project) => project.skills)
  projects!: Project[];

  @ManyToMany(() => Experience, (experience) => experience.skills)
  experiences!: Experience[];

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
