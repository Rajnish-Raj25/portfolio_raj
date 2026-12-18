import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ContactSubmission } from "../../database/entities";

@Injectable()
export class ContactNotificationService {
  private readonly logger = new Logger(ContactNotificationService.name);

  constructor(private readonly config: ConfigService) {}

  async notify(submission: ContactSubmission): Promise<void> {
    const apiKey = this.config.get<string>("RESEND_API_KEY");
    const to = this.config.get<string>("CONTACT_NOTIFICATION_EMAIL");
    const from = this.config.get<string>("RESEND_FROM_EMAIL");

    if (!apiKey || !to || !from) {
      return;
    }

    const text = [
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      `Company: ${submission.company ?? "Not provided"}`,
      `Inquiry type: ${submission.inquiryType}`,
      `Subject: ${submission.subject}`,
      "",
      submission.message,
    ].join("\n");

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: submission.email,
          subject: `Portfolio inquiry: ${submission.subject}`,
          text,
        }),
        signal: AbortSignal.timeout(5000),
      });

      if (!response.ok) {
        this.logger.error(
          `Resend notification failed with HTTP ${response.status}.`,
        );
      }
    } catch (error) {
      this.logger.error(
        "Resend notification request failed.",
        error instanceof Error ? error.stack : undefined,
      );
    }
  }
}
