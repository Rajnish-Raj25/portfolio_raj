import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ContactSubmission } from "../../database/entities";
import { AnalyticsModule } from "../analytics/analytics.module";
import { ContactController } from "./contact.controller";
import { ContactNotificationService } from "./contact-notification.service";
import { ContactService } from "./contact.service";

@Module({
  imports: [AnalyticsModule, TypeOrmModule.forFeature([ContactSubmission])],
  controllers: [ContactController],
  providers: [ContactService, ContactNotificationService],
})
export class ContactModule {}
