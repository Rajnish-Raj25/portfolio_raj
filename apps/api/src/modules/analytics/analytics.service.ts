import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { In, Repository } from "typeorm";
import {
  AnalyticsEvent,
  AnalyticsEventType,
  Project,
  ProjectStatus,
} from "../../database/entities";
import {
  ClientAnalyticsEventType,
  CreateAnalyticsEventDto,
} from "./dto/create-analytics-event.dto";

const eventTypeMap: Record<ClientAnalyticsEventType, AnalyticsEventType> = {
  [ClientAnalyticsEventType.PAGE_VIEW]: AnalyticsEventType.PAGE_VIEW,
  [ClientAnalyticsEventType.PROJECT_VIEW]: AnalyticsEventType.PROJECT_VIEW,
  [ClientAnalyticsEventType.RESUME_DOWNLOAD]:
    AnalyticsEventType.RESUME_DOWNLOAD,
  [ClientAnalyticsEventType.CTA_CLICK]: AnalyticsEventType.CTA_CLICK,
};

const validOverviewRanges = new Set([7, 30, 90]);
const millisecondsPerDay = 24 * 60 * 60 * 1000;
const staticPublicPaths = new Set([
  "/",
  "/about",
  "/projects",
  "/experience",
  "/engineering",
  "/contact",
]);

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(AnalyticsEvent)
    private readonly events: Repository<AnalyticsEvent>,
    @InjectRepository(Project)
    private readonly projects: Repository<Project>,
  ) {}

  async recordClientEvent(dto: CreateAnalyticsEventDto) {
    const projectPath = dto.pagePath.match(
      /^\/projects\/([a-z0-9]+(?:-[a-z0-9]+)*)$/,
    );
    if (
      dto.eventType === ClientAnalyticsEventType.PROJECT_VIEW &&
      (!projectPath || dto.projectSlug !== projectPath[1])
    ) {
      throw new BadRequestException(
        "Project views must match a public project page.",
      );
    }

    let project: Project | null = null;
    if (projectPath) {
      if (dto.projectSlug && dto.projectSlug !== projectPath[1]) {
        throw new BadRequestException("Project slug must match the page path.");
      }
      project = await this.projects.findOneBy({
        slug: projectPath[1],
        status: In([ProjectStatus.PUBLISHED, ProjectStatus.IN_PROGRESS]),
      });
      if (!project) {
        throw new NotFoundException("Public project not found.");
      }
    } else if (dto.projectSlug || !staticPublicPaths.has(dto.pagePath)) {
      throw new BadRequestException("Analytics page path is not a public route.");
    }

    await this.events.save(
      this.events.create({
        eventType: eventTypeMap[dto.eventType],
        pagePath: dto.pagePath,
        eventLabel: dto.eventLabel ?? null,
        project,
      }),
    );

    return { recorded: true };
  }

  async recordContactSubmission(): Promise<void> {
    await this.events.save(
      this.events.create({
        eventType: AnalyticsEventType.CONTACT_SUBMISSION,
        pagePath: "/contact",
        eventLabel: null,
        project: null,
      }),
    );
  }

  async getOverview(days: number) {
    if (!validOverviewRanges.has(days)) {
      throw new BadRequestException("Analytics range must be 7, 30, or 90 days.");
    }

    const from = new Date(Date.now() - days * millisecondsPerDay);
    const counts = {
      [AnalyticsEventType.PAGE_VIEW]: 0,
      [AnalyticsEventType.PROJECT_VIEW]: 0,
      [AnalyticsEventType.RESUME_DOWNLOAD]: 0,
      [AnalyticsEventType.CONTACT_SUBMISSION]: 0,
      [AnalyticsEventType.CTA_CLICK]: 0,
    };

    const countRows = await this.events
      .createQueryBuilder("event")
      .select("event.eventType", "eventType")
      .addSelect("COUNT(event.id)", "count")
      .where("event.createdAt >= :from", { from })
      .groupBy("event.eventType")
      .getRawMany<{ eventType: AnalyticsEventType; count: string }>();

    for (const row of countRows) {
      counts[row.eventType] = Number.parseInt(row.count, 10);
    }

    const dayExpression =
      "TO_CHAR(DATE_TRUNC('day', event.createdAt AT TIME ZONE 'UTC'), 'YYYY-MM-DD')";
    const [dailyRows, topPages, topProjects] = await Promise.all([
      this.events
        .createQueryBuilder("event")
        .select(dayExpression, "date")
        .addSelect("COUNT(event.id)", "count")
        .where("event.createdAt >= :from", { from })
        .groupBy(dayExpression)
        .orderBy("date", "ASC")
        .getRawMany<{ date: string; count: string }>(),
      this.events
        .createQueryBuilder("event")
        .select("event.pagePath", "pagePath")
        .addSelect("COUNT(event.id)", "count")
        .where("event.createdAt >= :from", { from })
        .groupBy("event.pagePath")
        .orderBy("count", "DESC")
        .take(10)
        .getRawMany<{ pagePath: string; count: string }>(),
      this.events
        .createQueryBuilder("event")
        .innerJoin("event.project", "project")
        .select("project.slug", "slug")
        .addSelect("project.name", "name")
        .addSelect("COUNT(event.id)", "count")
        .where("event.eventType = :eventType", {
          eventType: AnalyticsEventType.PROJECT_VIEW,
        })
        .andWhere("event.createdAt >= :from", { from })
        .groupBy("project.slug")
        .addGroupBy("project.name")
        .orderBy("count", "DESC")
        .take(10)
        .getRawMany<{ slug: string; name: string; count: string }>(),
    ]);

    return {
      days,
      from: from.toISOString(),
      totalEvents: Object.values(counts).reduce(
        (total, count) => total + count,
        0,
      ),
      counts,
      daily: dailyRows.map((row) => ({
        date: row.date,
        count: Number.parseInt(row.count, 10),
      })),
      topPages: topPages.map((row) => ({
        pagePath: row.pagePath,
        count: Number.parseInt(row.count, 10),
      })),
      topProjects: topProjects.map((row) => ({
        slug: row.slug,
        name: row.name,
        count: Number.parseInt(row.count, 10),
      })),
    };
  }
}
