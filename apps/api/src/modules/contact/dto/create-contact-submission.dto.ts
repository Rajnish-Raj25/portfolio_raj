import { Transform } from "class-transformer";
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";

export enum ContactInquiryType {
  OPPORTUNITY = "opportunity",
  COLLABORATION = "collaboration",
  QUESTION = "question",
  OTHER = "other",
}

function trimString({ value }: { value: unknown }): unknown {
  return typeof value === "string" ? value.trim() : value;
}

export class CreateContactSubmissionDto {
  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name!: string;

  @Transform(trimString)
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @Transform(trimString)
  @IsOptional()
  @IsString()
  @MaxLength(180)
  company?: string;

  @IsEnum(ContactInquiryType)
  inquiryType!: ContactInquiryType;

  @Transform(trimString)
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  subject!: string;

  @Transform(trimString)
  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  message!: string;

  @Transform(trimString)
  @IsOptional()
  @IsString()
  @MaxLength(200)
  website?: string;
}
