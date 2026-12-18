# Rajnish Raj — Portfolio

A TypeScript monorepo for a Next.js portfolio frontend and a NestJS REST API.
The applications are separate npm workspaces so they can be developed and
deployed independently.

## Architecture

```text
apps/
  web/                 Next.js App Router frontend
    public/            Downloadable resume
    src/app/           Public routes, metadata, and global styles
    src/components/    Shared navigation, cards, and page components
    src/lib/           Editable portfolio content
  api/                 NestJS REST API
    src/               Application bootstrap and modules
    src/modules/       Feature modules
      contact/
      projects/
      experience/
      skills/
      articles/
      admin/
      analytics/
    src/database/      TypeORM entities, migrations, and seed data
```

The web app owns rendering, accessible interactions, and SEO. The API owns
validation, business rules, authentication, and persistence. PostgreSQL is the
source of truth for editable portfolio content and contact submissions. The API
uses controller/service/repository boundaries; feature modules own their DTOs
and domain logic. The frontend uses Server Components by default and adds Client
Components only for interactive behavior.

The API uses explicit TypeORM migrations with `synchronize: false`. Its initial
schema includes profiles, experiences, projects, skills, articles, contact
submissions, analytics events, and admin users. Project and experience skill associations use join tables. Article, contact,
analytics, and admin records are not seeded unless there is real content to add.

## Portfolio and engagement API

After applying the migration and seed, the API provides public content reads,
contact submission, and analytics endpoints:

- `GET /api/v1/profile`
- `GET /api/v1/projects` and `GET /api/v1/projects/:slug`
- `GET /api/v1/experiences`
- `GET /api/v1/skills`
- `GET /api/v1/articles` and `GET /api/v1/articles/:slug`
- `POST /api/v1/contact`

Draft projects and articles are never included in public responses. The profile
response omits the phone field. Contact requests are validated, stored in
PostgreSQL, rate-limited to five attempts per 15 minutes per API instance, and
require an idempotency key. A hidden honeypot field provides basic spam
filtering. Optional Resend notifications use `RESEND_API_KEY`,
`CONTACT_NOTIFICATION_EMAIL`, and `RESEND_FROM_EMAIL`; contact persistence
does not depend on them.

`POST /api/v1/analytics/events` accepts rate-limited page, project, resume, and
CTA events. Contact submissions are recorded after they are persisted. Events
store only a sanitized path and optional generic label/project relation; query
strings and fragments are discarded, and no IP address, user agent, or contact
details are recorded. Analytics requests are asynchronous and do not block
portfolio navigation or contact confirmation. Admins can view aggregate
30-day counts and top pages/projects at `GET /api/v1/admin/analytics/overview`.

## Admin dashboard

The `/admin` route provides a protected dashboard for contact submissions and
editing the profile, projects, experience, skills, and articles. Content is
edited as validated JSON. Admin APIs are under `/api/v1/admin`; login uses a
short-lived JWT in an HttpOnly, SameSite=Lax cookie, and role checks are applied
on the server. Admin mutations require the request origin to match
`CORS_ORIGIN`. Admin credentials are never seeded or hardcoded.

Available operations include `GET /profile`, `PUT /profile`, CRUD endpoints
for `/projects`, `/experiences`, `/skills`, and `/articles`, plus
`GET /contact-submissions` and `PATCH /contact-submissions/:id` for admins.
Editors can manage portfolio content; contact submissions are admin-only.
Analytics overview is available to authenticated admins.

To provision an account, first configure `DATABASE_URL`, `JWT_SECRET` (at
least 32 characters), `CORS_ORIGIN`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in the
root `.env`. Use a password with at least 12 characters and no more than 72
UTF-8 bytes. Apply the migration, then run:

```sh
npm run admin:create --workspace=@portfolio/api
```

The provisioning command hashes the password and creates or updates the
configured admin account. Keep `.env` private. `ADMIN_EMAIL` and
`ADMIN_PASSWORD` are only needed when provisioning or rotating the account;
the API uses the stored password hash to authenticate logins.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Local development

1. Copy `.env.example` to `.env` and `apps/web/.env.example` to
   `apps/web/.env.local`. The example database password is for local
   development only; replace it with a strong value before sharing the setup.
2. Start the isolated local PostgreSQL service:

   ```sh
   docker compose up -d db
   ```

   The database binds to `127.0.0.1:5434` and stores data in a named Docker
   volume, separate from other local PostgreSQL containers.
3. Install dependencies from the repository root:

   ```sh
   npm install
   ```

4. Apply the schema and seed the portfolio content:

   ```sh
   npm run db:migrate --workspace=@portfolio/api
   npm run db:seed --workspace=@portfolio/api
   ```

5. Start either app in its own terminal:

   ```sh
   npm run dev:web
   npm run dev:api
   ```

The frontend runs on `http://localhost:3000`; the API listens on port `4000`
and uses the `/api/v1` prefix. Root `.env` configures the API and database;
`apps/web/.env.local` configures the frontend API URL and site origin.

## Workspace commands

- `npm run build` — build both applications
- `npm run lint` — lint the Next.js application
- `npm test` — build the API and run its unit tests
- `npm run typecheck` — type-check both applications
- `npm run dev:web` — start Next.js in development mode
- `npm run dev:api` — start NestJS in watch mode
- `npm run db:migrate --workspace=@portfolio/api` — compile and apply migrations
- `npm run db:migrate:prod --workspace=@portfolio/api` — apply migrations from compiled API
- `npm run db:revert --workspace=@portfolio/api` — revert the last migration
- `npm run db:seed --workspace=@portfolio/api` — seed initial profile content

## Environment variables

See `.env.example` and `apps/web/.env.example` for local-development variables.
Secrets and machine-specific configuration belong in ignored `.env` files.
The seed command creates no administrator account. Provision one separately
with the protected dashboard instructions above.

## Production readiness

Before deployment, set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin in
the web build environment, and set `CORS_ORIGIN` to that exact origin for the
API. Provide a strong `JWT_SECRET`, a production PostgreSQL `DATABASE_URL`,
and `DATABASE_SSL=true` when required by the database provider. Provision the
administrator explicitly; never deploy the example database password. TLS
termination and database backups must be configured by the hosting platform.

The site publishes `/robots.txt` and `/sitemap.xml`; the admin route is
excluded from indexing. Set `NEXT_PUBLIC_SITE_URL` in the frontend build
environment so canonical and sitemap URLs use the deployment domain. Security
response headers are configured for both applications. Rate limits use
in-memory state per API process, so deployments with multiple API instances
should enforce shared limits at the gateway or with shared storage.

## Free-tier deployment

The deployed setup uses Vercel Hobby for the frontend and serverless API, and
Neon Free for PostgreSQL. These hobby-tier services do not provide production
uptime or managed-backup guarantees; monitor usage and review the current
[Vercel Hobby limits](https://vercel.com/docs/plans/hobby) and
[Neon plan limits](https://neon.com/docs/introduction/plans).

1. Create a Vercel project for the frontend with root directory `apps/web`,
   framework Next.js, and Node.js 24.
2. Create a separate Vercel project for the API with root directory `apps/api`,
   framework **Other**, build command `npm run build`, and Node.js 24. The API
   uses the Vercel function and rewrite in `apps/api/vercel.json`; keep the
   `apps/api/public` directory so Vercel's static output directory is present.
3. In the API project's **Production** environment, configure:
   - `DATABASE_URL` — the pooled Neon connection string.
   - `DATABASE_SSL=true` and `DB_LOGGING=false`.
   - `CORS_ORIGIN` — the frontend's canonical HTTPS origin, without a path or
     trailing slash.
   - `JWT_SECRET` — a randomly generated secret with at least 32 characters.
   - Optional `RESEND_API_KEY`, `CONTACT_NOTIFICATION_EMAIL`, and
     `RESEND_FROM_EMAIL` values for contact notifications.
4. In the frontend project's **Production** environment, configure:
   - `API_BASE_URL` — the API's HTTPS URL ending in `/api/v1`, for example
     `https://<api-project>.vercel.app/api/v1`.
   - `NEXT_PUBLIC_API_BASE_URL` — `/api/v1`. Browser requests use the frontend
     origin and are proxied by the Next.js rewrite, keeping admin cookies
     same-origin.
   - `NEXT_PUBLIC_SITE_URL` — the canonical HTTPS frontend origin.

   Server-rendered portfolio content uses `API_BASE_URL` directly. Keep
   `CORS_ORIGIN` set to the same frontend origin.
5. Apply the schema and seed portfolio content. For one-off database commands,
   temporarily set `DATABASE_URL` to the pooled Neon URL,
   `DATABASE_URL_UNPOOLED` to the direct URL, and `DATABASE_SSL=true` in the
   ignored root `.env` file. Run:

   ```sh
   npm run db:migrate --workspace=@portfolio/api
   npm run db:seed --workspace=@portfolio/api
   ```

   To enable the protected admin dashboard, add a strong `ADMIN_EMAIL` and
   `ADMIN_PASSWORD` to `.env` and run:

   ```sh
   npm run admin:create --workspace=@portfolio/api
   ```

   Restore local values and remove production credentials from `.env` afterward.
   Never commit `.env`. Contact submissions are persisted even when Resend is
   not configured.
6. Deploy both Vercel projects and verify the public pages, sitemap, API-backed
   project list, contact flow, and admin authentication.

Production API settings are intentionally not committed as secrets. Vercel
Preview deployments do not receive production API configuration by default;
they render bundled portfolio content without accessing the production admin
or contact APIs.

## Portfolio content

The public profile, skills, experience timeline, project descriptions, and
engineering topics are maintained in `apps/web/src/lib/portfolio-data.ts`.
Project case studies include high-level contribution maps, not confidential
internal architecture diagrams. TaskFlow's map is explicitly a proposed design
while the personal project is in progress.
The home, about, projects, experience, contact, and engineering pages read
public content from the API when available. Set `API_BASE_URL` for server-side
page data and `NEXT_PUBLIC_API_BASE_URL` for browser-side contact submissions.
If the read API is unreachable or returns invalid data, the site logs the issue,
shows a status notice, and renders the bundled portfolio snapshot.
The downloadable resume is served from `apps/web/public/rajnish-raj-resume.pdf`.
The reusable profile image reads its configurable local path from the same
portfolio data file and currently uses `apps/web/public/rajnish-raj-profile.jpeg`.
The contact page includes a validated client-side form that posts to
`NEXT_PUBLIC_API_BASE_URL/contact`. It reports success only after the API
confirms persistence; if submission fails, it shows an email fallback rather
than a false success state. A live database is required to accept submissions.
