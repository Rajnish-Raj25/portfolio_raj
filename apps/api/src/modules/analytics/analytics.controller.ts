import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { Throttle, ThrottlerGuard } from "@nestjs/throttler";
import { AnalyticsService } from "./analytics.service";
import { CreateAnalyticsEventDto } from "./dto/create-analytics-event.dto";

@Controller("analytics/events")
@UseGuards(ThrottlerGuard)
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  @Post()
  @Throttle({ default: { limit: 100, ttl: 900_000 } })
  record(@Body() dto: CreateAnalyticsEventDto) {
    return this.analytics.recordClientEvent(dto);
  }
}
