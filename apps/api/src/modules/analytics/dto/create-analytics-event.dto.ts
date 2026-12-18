import { Transform } from "class-transformer";
import {
  IsEnum,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from "class-validator";

export enum ClientAnalyticsEventType {
  PAGE_VIEW = "page_view",
  PROJECT_VIEW = "project_view",
  RESUME_DOWNLOAD = "resume_download",
  CTA_CLICK = "cta_click",
}

export enum ClientAnalyticsEventLabel {
  EXPLORE_WORK = "explore-work",
  CONTACT = "contact",
  RESUME = "resume",
}

export class CreateAnalyticsEventDto {
  @IsEnum(ClientAnalyticsEventType)
  eventType!: ClientAnalyticsEventType;

  @Transform(({ value }) =>
    typeof value === "string" ? value.trim().split(/[?#]/, 1)[0] : value,
  )
  @IsString()
  @Matches(/^\/(?!\/)(?!.*\\)[^\s?#]*$/)
  @MaxLength(256)
  pagePath!: string;

  @Transform(({ value }) =>
    typeof value === "string" ? value.trim().toLowerCase() : value,
  )
  @IsOptional()
  @IsEnum(ClientAnalyticsEventLabel)
  eventLabel?: ClientAnalyticsEventLabel;

  @Transform(({ value }) =>
    typeof value === "string" ? value.trim().toLowerCase() : value,
  )
  @IsOptional()
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  @MaxLength(140)
  projectSlug?: string;
}
