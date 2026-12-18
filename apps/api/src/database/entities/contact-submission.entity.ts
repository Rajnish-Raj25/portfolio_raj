import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

export enum ContactSubmissionStatus {
  NEW = "new",
  READ = "read",
  ARCHIVED = "archived",
}

@Entity({ name: "contact_submissions" })
@Index("IDX_contact_submissions_status_created", ["status", "createdAt"])
@Index("IDX_contact_submissions_email_created", ["email", "createdAt"])
export class ContactSubmission {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 120 })
  name!: string;

  @Column({ type: "varchar", length: 254 })
  email!: string;

  @Column({ type: "varchar", length: 180, nullable: true })
  company!: string | null;

  @Column({ name: "inquiry_type", type: "varchar", length: 80 })
  inquiryType!: string;

  @Column({ type: "varchar", length: 200 })
  subject!: string;

  @Column({ type: "text" })
  message!: string;

  @Column({
    type: "enum",
    enum: ContactSubmissionStatus,
    enumName: "contact_submission_status_enum",
    default: ContactSubmissionStatus.NEW,
  })
  status!: ContactSubmissionStatus;

  @Index("UQ_contact_submissions_idempotency_key", { unique: true })
  @Column({
    name: "idempotency_key",
    type: "varchar",
    length: 128,
    nullable: true,
  })
  idempotencyKey!: string | null;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
