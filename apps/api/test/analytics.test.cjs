require("reflect-metadata");

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { ValidationPipe } = require("@nestjs/common");
const {
  AnalyticsEventType,
  ProjectStatus,
} = require("../dist/database/entities/index.js");
const { AnalyticsService } = require("../dist/modules/analytics/analytics.service.js");
const {
  ClientAnalyticsEventType,
  ClientAnalyticsEventLabel,
  CreateAnalyticsEventDto,
} = require("../dist/modules/analytics/dto/create-analytics-event.dto.js");

const validationPipe = new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
});
const bodyMetadata = {
  type: "body",
  metatype: CreateAnalyticsEventDto,
};

test("analytics DTO strips query strings and rejects private or extra fields", async () => {
  const event = await validationPipe.transform(
    {
      eventType: ClientAnalyticsEventType.PAGE_VIEW,
      pagePath: "/projects/taskflow?email=private@example.com#details",
      eventLabel: ClientAnalyticsEventLabel.EXPLORE_WORK,
    },
    bodyMetadata,
  );

  assert.equal(event.pagePath, "/projects/taskflow");
  await assert.rejects(
    validationPipe.transform(
      { ...event, eventLabel: "private-name" },
      bodyMetadata,
    ),
  );
  await assert.rejects(
    validationPipe.transform(
      { ...event, eventType: AnalyticsEventType.CONTACT_SUBMISSION },
      bodyMetadata,
    ),
  );
  await assert.rejects(
    validationPipe.transform(
      {
        eventType: ClientAnalyticsEventType.PAGE_VIEW,
        pagePath: "/",
        email: "private@example.com",
      },
      bodyMetadata,
    ),
  );
});

test("project events link only to public portfolio projects", async () => {
  let savedEvent;
  const project = {
    slug: "taskflow",
    status: ProjectStatus.IN_PROGRESS,
  };
  const events = {
    create: (input) => ({ ...input }),
    save: async (event) => {
      savedEvent = event;
      return event;
    },
  };
  const projects = {
    findOneBy: async (where) =>
      where.slug === project.slug &&
      where.status._value.includes(project.status)
        ? project
        : null,
  };
  const service = new AnalyticsService(events, projects);

  await service.recordClientEvent({
    eventType: ClientAnalyticsEventType.PROJECT_VIEW,
    pagePath: "/projects/taskflow",
    projectSlug: "taskflow",
  });

  assert.equal(savedEvent.eventType, AnalyticsEventType.PROJECT_VIEW);
  assert.equal(savedEvent.project, project);
  assert.equal(savedEvent.pagePath, "/projects/taskflow");

  await assert.rejects(
    service.recordClientEvent({
      eventType: ClientAnalyticsEventType.PAGE_VIEW,
      pagePath: "/",
      projectSlug: "taskflow",
    }),
    (error) => error.getStatus() === 400,
  );
  await assert.rejects(
    service.recordClientEvent({
      eventType: ClientAnalyticsEventType.PAGE_VIEW,
      pagePath: "/private@example.com",
    }),
    (error) => error.getStatus() === 400,
  );
});

test("admin overview returns aggregates and rejects unsupported ranges", async () => {
  const rows = [
    [{ eventType: AnalyticsEventType.PAGE_VIEW, count: "2" }],
    [{ date: "2026-12-18", count: "2" }],
    [{ pagePath: "/", count: "2" }],
    [{ slug: "taskflow", name: "TaskFlow", count: "1" }],
  ];
  const events = {
    createQueryBuilder: () => {
      const builder = {};
      for (const method of [
        "select",
        "addSelect",
        "where",
        "andWhere",
        "groupBy",
        "addGroupBy",
        "orderBy",
        "take",
        "innerJoin",
      ]) {
        builder[method] = () => builder;
      }
      builder.getRawMany = async () => rows.shift();
      return builder;
    },
  };
  const service = new AnalyticsService(events, {});

  await assert.rejects(
    service.getOverview(14),
    (error) => error.getStatus() === 400,
  );

  const overview = await service.getOverview(30);
  assert.equal(overview.totalEvents, 2);
  assert.equal(overview.counts.page_view, 2);
  assert.equal(overview.daily[0].date, "2026-12-18");
  assert.equal(overview.topPages[0].pagePath, "/");
  assert.equal(overview.topProjects[0].slug, "taskflow");
});
