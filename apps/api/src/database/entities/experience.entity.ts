import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Profile } from "./profile.entity";
import { Project } from "./project.entity";
import { Skill } from "./skill.entity";

@Entity({ name: "experiences" })
@Index("UQ_experiences_slug", ["slug"], { unique: true })
@Index("IDX_experiences_profile_start", ["profile", "startDate"])
export class Experience {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Profile, (profile) => profile.experiences, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "profile_id" })
  profile!: Profile;

  @ManyToOne(() => Project, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "project_id" })
  project!: Project | null;

  @Column({ type: "varchar", length: 120 })
  slug!: string;

  @Column({ type: "varchar", length: 180 })
  company!: string;

  @Column({ type: "varchar", length: 140 })
  role!: string;

  @Column({ type: "varchar", length: 120 })
  location!: string;

  @Column({ name: "project_name", type: "varchar", length: 180 })
  projectName!: string;

  @Column({ name: "start_date", type: "date" })
  startDate!: string;

  @Column({ name: "end_date", type: "date", nullable: true })
  endDate!: string | null;

  @Column({ type: "text" })
  summary!: string;

  @Column({ type: "jsonb", default: () => "'[]'::jsonb" })
  highlights!: string[];

  @Column({ name: "sort_order", type: "smallint", default: 0 })
  sortOrder!: number;

  @ManyToMany(() => Skill, (skill) => skill.experiences)
  @JoinTable({
    name: "experience_skills",
    joinColumn: { name: "experience_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "skill_id", referencedColumnName: "id" },
  })
  skills!: Skill[];

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
