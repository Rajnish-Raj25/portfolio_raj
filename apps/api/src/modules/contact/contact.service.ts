import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import {
  ContactSubmission,
  ContactSubmissionStatus,
} from "../../database/entities";
import { QueryFailedError, Repository } from "typeorm";
import { ContactNotificationService } from "./contact-notification.service";
import { CreateContactSubmissionDto } from "./dto/create-contact-submission.dto";
import { AnalyticsService } from "../analytics/analytics.service";

function isIdempotencyConflict(error: unknown): boolean {
  if (!(error instanceof QueryFailedError)) {
    return false;
  }

  const driverError = error.driverError;
  if (typeof driverError !== "object" || driverError === null) {
    return false;
  }

  return (
    "code" in driverError &&
    driverError.code === "23505" &&
    "constraint" in driverError &&
    driverError.constraint === "UQ_contact_submissions_idempotency_key"
  );
}

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactSubmission)
    private readonly submissions: Repository<ContactSubmission>,
    private readonly notificationService: ContactNotificationService,
    private readonly analytics: AnalyticsService,
  ) {}

  async create(
    dto: CreateContactSubmissionDto,
    idempotencyKey: string,
  ): Promise<{ id: string; status: "received" }> {
    if (dto.website?.trim()) {
      throw new BadRequestException("Unable to process contact submission.");
    }

    const existing = await this.submissions.findOneBy({ idempotencyKey });
    if (existing) {
      return { id: existing.id, status: "received" };
    }

    const submission = this.submissions.create({
      name: dto.name,
      email: dto.email.toLowerCase(),
      company: dto.company?.trim() || null,
      inquiryType: dto.inquiryType,
      subject: dto.subject,
      message: dto.message,
      status: ContactSubmissionStatus.NEW,
      idempotencyKey,
    });

    let saved: ContactSubmission;
    try {
      saved = await this.submissions.save(submission);
    } catch (error) {
      if (!isIdempotencyConflict(error)) {
        throw error;
      }

      const duplicate = await this.submissions.findOneBy({ idempotencyKey });
      if (!duplicate) {
        throw error;
      }

      return { id: duplicate.id, status: "received" };
    }

    void this.analytics.recordContactSubmission().catch(() => {
      console.error("Unable to record contact submission analytics.");
    });
    await this.notificationService.notify(saved);

    return { id: saved.id, status: "received" };
  }
}
