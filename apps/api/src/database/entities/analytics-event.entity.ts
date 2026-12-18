import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Project } from "./project.entity";

export enum AnalyticsEventType {
  PAGE_VIEW = "page_view",
  PROJECT_VIEW = "project_view",
  RESUME_DOWNLOAD = "resume_download",
  CONTACT_SUBMISSION = "contact_submission",
  CTA_CLICK = "cta_click",
}

@Entity({ name: "analytics_events" })
@Index("IDX_analytics_events_created_at", ["createdAt"])
@Index("IDX_analytics_events_type_created", ["eventType", "createdAt"])
export class AnalyticsEvent {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({
    name: "event_type",
    type: "enum",
    enum: AnalyticsEventType,
    enumName: "analytics_event_type_enum",
  })
  eventType!: AnalyticsEventType;

  @Column({ name: "page_path", type: "varchar", length: 2048 })
  pagePath!: string;

  @ManyToOne(() => Project, (project) => project.analyticsEvents, {
    nullable: true,
    onDelete: "SET NULL",
  })
  @JoinColumn({ name: "project_id" })
  project!: Project | null;

  @Column({ name: "event_label", type: "varchar", length: 120, nullable: true })
  eventLabel!: string | null;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;
}
