require("reflect-metadata");

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { ValidationPipe } = require("@nestjs/common");
const { QueryFailedError } = require("typeorm");
const {
  ContactInquiryType,
  CreateContactSubmissionDto,
} = require("../dist/modules/contact/dto/create-contact-submission.dto.js");
const {
  ContactNotificationService,
} = require("../dist/modules/contact/contact-notification.service.js");
const { ContactService } = require("../dist/modules/contact/contact.service.js");

const analyticsService = {
  recordContactSubmission: async () => {},
};

const validPayload = {
  name: "Rajnish Raj",
  email: "rajnish@example.com",
  company: "",
  inquiryType: ContactInquiryType.QUESTION,
  subject: "A portfolio question",
  message: "I would like to discuss a project opportunity.",
  website: "",
};

test("contact DTO trims valid fields and rejects invalid or extra input", async () => {
  const validationPipe = new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  });
  const metadata = { type: "body", metatype: CreateContactSubmissionDto };
  const payload = await validationPipe.transform(
    { ...validPayload, name: "  Rajnish Raj  " },
    metadata,
  );

  assert.equal(payload.name, "Rajnish Raj");
  await assert.rejects(
    validationPipe.transform(
      { ...validPayload, inquiryType: "unknown" },
      metadata,
    ),
  );
  await assert.rejects(
    validationPipe.transform({ ...validPayload, unexpected: "field" }, metadata),
  );
});

test("contact submission retries with the same key do not save or notify twice", async () => {
  let savedSubmission = null;
  let saveCount = 0;
  let notificationCount = 0;
  const repository = {
    findOneBy: async () => savedSubmission,
    create: (input) => ({ ...input }),
    save: async (input) => {
      saveCount += 1;
      savedSubmission = { ...input, id: "submission-id" };
      return savedSubmission;
    },
  };
  const notificationService = {
    notify: async () => {
      notificationCount += 1;
    },
  };
  const service = new ContactService(
    repository,
    notificationService,
    analyticsService,
  );
  const dto = { ...validPayload, website: undefined };

  const first = await service.create(dto, "5f2e8c1d-9f2d-4a2d-b1ef-8571e9287ab1");
  const retry = await service.create(dto, "5f2e8c1d-9f2d-4a2d-b1ef-8571e9287ab1");

  assert.deepEqual(retry, first);
  assert.equal(saveCount, 1);
  assert.equal(notificationCount, 1);
});

test("contact honeypot rejects automated submissions", async () => {
  const service = new ContactService(
    { findOneBy: async () => null },
    { notify: async () => {} },
    analyticsService,
  );

  await assert.rejects(
    service.create(
      { ...validPayload, website: "bot-filled-this" },
      "5f2e8c1d-9f2d-4a2d-b1ef-8571e9287ab1",
    ),
    (error) => error.getStatus() === 400,
  );
});

test("concurrent retries return the already-persisted submission", async () => {
  const duplicate = { id: "submission-id" };
  let lookupCount = 0;
  let notificationCount = 0;
  const repository = {
    findOneBy: async () => {
      lookupCount += 1;
      return lookupCount === 1 ? null : duplicate;
    },
    create: (input) => ({ ...input }),
    save: async () => {
      throw new QueryFailedError("INSERT", [], {
        code: "23505",
        constraint: "UQ_contact_submissions_idempotency_key",
      });
    },
  };
  const notificationService = {
    notify: async () => {
      notificationCount += 1;
    },
  };
  const service = new ContactService(
    repository,
    notificationService,
    analyticsService,
  );

  const result = await service.create(
    { ...validPayload, website: undefined },
    "5f2e8c1d-9f2d-4a2d-b1ef-8571e9287ab1",
  );

  assert.deepEqual(result, { id: "submission-id", status: "received" });
  assert.equal(notificationCount, 0);
});

test("contact notification is optional when Resend is not configured", async () => {
  const service = new ContactNotificationService({ get: () => undefined });

  await assert.doesNotReject(
    service.notify({
      name: "Rajnish Raj",
      email: "rajnish@example.com",
      company: null,
      inquiryType: "question",
      subject: "A portfolio question",
      message: "I would like to discuss a project.",
    }),
  );
});
