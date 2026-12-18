import {
  Body,
  BadRequestException,
  Controller,
  Headers,
  Post,
  UseGuards,
} from "@nestjs/common";
import { isUUID } from "class-validator";
import { Throttle, ThrottlerGuard } from "@nestjs/throttler";
import { ContactService } from "./contact.service";
import { CreateContactSubmissionDto } from "./dto/create-contact-submission.dto";

@Controller("contact")
@UseGuards(ThrottlerGuard)
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @Throttle({ default: { limit: 5, ttl: 900_000 } })
  create(
    @Body() dto: CreateContactSubmissionDto,
    @Headers("idempotency-key") idempotencyKey?: string,
  ) {
    if (!idempotencyKey || !isUUID(idempotencyKey, "4")) {
      throw new BadRequestException("A valid Idempotency-Key header is required.");
    }

    return this.contactService.create(dto, idempotencyKey);
  }
}
