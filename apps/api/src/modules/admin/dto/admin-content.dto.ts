import { Transform, Type } from "class-transformer";
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsDateString,
  IsEmail,
  IsEnum,
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from "class-validator";
import {
  ArticleStatus,
  ContactSubmissionStatus,
  ProjectStatus,
} from "../../../database/entities";

const trimString = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim() : value;

const httpUrlOptions = { protocols: ["http", "https"], require_protocol: true };

export class AdminSocialLinksDto {
  @Transform(trimString)
  @IsOptional()
  @IsUrl(httpUrlOptions)
  github?: string;

  @Transform(trimString)
  @IsOptional()
  @IsUrl(httpUrlOptions)
  linkedin?: string;
}

export class UpdateAdminProfileDto {
  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  title!: string;

  @Transform(trimString)
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @Transform(trimString)
  @IsOptional()
  @IsString()
  @MaxLength(40)
  phone?: string | null;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  location!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  summary!: string;

  @IsObject()
  @ValidateNested()
  @Type(() => AdminSocialLinksDto)
  socialLinks!: AdminSocialLinksDto;
}

export class AdminProjectScreenshotDto {
  @Transform(trimString)
  @IsString()
  @Matches(/^(?:\/(?!\/)\S*|https?:\/\/\S+)$/)
  @MinLength(1)
  @MaxLength(2048)
  src!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(300)
  alt!: string;

  @Transform(trimString)
  @IsOptional()
  @IsString()
  @MaxLength(300)
  caption?: string;
}

export class UpsertAdminProjectDto {
  @Transform(trimString)
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  @MaxLength(140)
  slug!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(180)
  name!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(180)
  category!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(5)
  @MaxLength(500)
  shortDescription!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  overview!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  problemStatement!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  solution!: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(30)
  @IsString({ each: true })
  @MaxLength(500, { each: true })
  technicalChallenges?: string[];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(30)
  @IsString({ each: true })
  @MaxLength(500, { each: true })
  engineeringDecisions?: string[];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @ArrayUnique((item: AdminProjectScreenshotDto) => item.src)
  @ValidateNested({ each: true })
  @Type(() => AdminProjectScreenshotDto)
  screenshots?: AdminProjectScreenshotDto[];

  @Transform(trimString)
  @IsOptional()
  @IsUrl(httpUrlOptions)
  @MaxLength(2048)
  githubUrl?: string | null;

  @Transform(trimString)
  @IsOptional()
  @IsUrl(httpUrlOptions)
  @MaxLength(2048)
  demoUrl?: string | null;

  @IsEnum(ProjectStatus)
  status!: ProjectStatus;

  @IsInt()
  @Min(0)
  @Max(32767)
  sortOrder!: number;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(100)
  @ArrayUnique()
  @IsString({ each: true })
  @MaxLength(120, { each: true })
  skillNames?: string[];
}

export class UpsertAdminExperienceDto {
  @Transform(trimString)
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  @MaxLength(120)
  slug!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(180)
  company!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(140)
  role!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  location!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(180)
  projectName!: string;

  @Transform(trimString)
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  projectSlug?: string | null;

  @Transform(trimString)
  @IsDateString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  startDate!: string;

  @Transform(trimString)
  @IsOptional()
  @IsDateString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  endDate?: string | null;

  @Transform(trimString)
  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  summary!: string;

  @IsArray()
  @ArrayMaxSize(30)
  @IsString({ each: true })
  @MaxLength(500, { each: true })
  highlights!: string[];

  @IsInt()
  @Min(0)
  @Max(32767)
  sortOrder!: number;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @ArrayUnique()
  @IsString({ each: true })
  @MaxLength(120, { each: true })
  skillNames?: string[];
}

export class UpsertAdminSkillDto {
  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  category!: string;

  @IsInt()
  @Min(0)
  @Max(32767)
  sortOrder!: number;
}

export class UpsertAdminArticleDto {
  @Transform(trimString)
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  @MaxLength(180)
  slug!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(3)
  @MaxLength(240)
  title!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  excerpt!: string;

  @Transform(trimString)
  @IsOptional()
  @IsString()
  @MaxLength(50000)
  body?: string | null;

  @IsArray()
  @ArrayUnique()
  @IsString({ each: true })
  @MaxLength(80, { each: true })
  tags!: string[];

  @IsEnum(ArticleStatus)
  status!: ArticleStatus;

  @Transform(trimString)
  @IsOptional()
  @IsDateString()
  publishedAt?: string | null;
}

export class UpdateContactSubmissionStatusDto {
  @IsEnum(ContactSubmissionStatus)
  status!: ContactSubmissionStatus;
}
