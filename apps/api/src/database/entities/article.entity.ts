import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Profile } from "./profile.entity";

export enum ArticleStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
}

@Entity({ name: "articles" })
@Index("UQ_articles_slug", ["slug"], { unique: true })
@Index("IDX_articles_status_published", ["status", "publishedAt"])
export class Article {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Profile, (profile) => profile.articles, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "author_id" })
  author!: Profile;

  @Column({ type: "varchar", length: 180 })
  slug!: string;

  @Column({ type: "varchar", length: 240 })
  title!: string;

  @Column({ type: "varchar", length: 500 })
  excerpt!: string;

  @Column({ type: "text", nullable: true })
  body!: string | null;

  @Column({ type: "varchar", array: true, default: () => "'{}'::varchar[]" })
  tags!: string[];

  @Column({
    type: "enum",
    enum: ArticleStatus,
    enumName: "article_status_enum",
    default: ArticleStatus.DRAFT,
  })
  status!: ArticleStatus;

  @Column({ name: "published_at", type: "timestamptz", nullable: true })
  publishedAt!: Date | null;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
