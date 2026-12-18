import { AnalyticsEventType } from "@/lib/analytics";

export type AnalyticsOverview = {
  days: number;
  from: string;
  totalEvents: number;
  counts: Record<AnalyticsEventType, number>;
  daily: { date: string; count: number }[];
  topPages: { pagePath: string; count: number }[];
  topProjects: { slug: string; name: string; count: number }[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isCountRows<T extends string>(
  value: unknown,
  key: T,
): value is Array<Record<T, string> & { count: number }> {
  return (
    Array.isArray(value) &&
    value.every(
      (row) =>
        isRecord(row) &&
        typeof row[key] === "string" &&
        isCount(row.count),
    )
  );
}

export function isAnalyticsOverview(
  value: unknown,
): value is AnalyticsOverview {
  if (!isRecord(value) || !isRecord(value.counts)) {
    return false;
  }

  const counts = value.counts;
  const eventTypes = Object.values(AnalyticsEventType);
  return (
    (value.days === 7 || value.days === 30 || value.days === 90) &&
    typeof value.from === "string" &&
    isCount(value.totalEvents) &&
    eventTypes.every((eventType) => isCount(counts[eventType])) &&
    isCountRows(value.daily, "date") &&
    isCountRows(value.topPages, "pagePath") &&
    Array.isArray(value.topProjects) &&
    value.topProjects.every(
      (project) =>
        isRecord(project) &&
        typeof project.slug === "string" &&
        typeof project.name === "string" &&
        isCount(project.count),
    )
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <article className="admin-analytics-metric">
      <span>{label}</span>
      <strong>{value.toLocaleString()}</strong>
    </article>
  );
}

export function AdminAnalyticsPanel({
  overview,
  loading,
}: {
  overview: AnalyticsOverview | null;
  loading: boolean;
}) {
  if (loading) {
    return (
      <p aria-live="polite" className="admin-empty" role="status">
        Loading analytics...
      </p>
    );
  }

  if (!overview) {
    return <p className="admin-empty">Analytics are not available.</p>;
  }

  return (
    <section aria-label={`Engagement in the last ${overview.days} days`}>
      <div className="admin-analytics-grid">
        <Metric label="Total events" value={overview.totalEvents} />
        <Metric label="Page views" value={overview.counts.page_view} />
        <Metric label="Project views" value={overview.counts.project_view} />
        <Metric
          label="Resume downloads"
          value={overview.counts.resume_download}
        />
        <Metric
          label="Contact submissions"
          value={overview.counts.contact_submission}
        />
        <Metric label="CTA clicks" value={overview.counts.cta_click} />
      </div>

      <div className="admin-analytics-tables">
        <section className="admin-analytics-card">
          <h3>Top pages</h3>
          {overview.topPages.length ? (
            <ol>
              {overview.topPages.map((page) => (
                <li key={page.pagePath}>
                  <span>{page.pagePath}</span>
                  <strong>{page.count.toLocaleString()}</strong>
                </li>
              ))}
            </ol>
          ) : (
            <p className="admin-empty">No page activity recorded yet.</p>
          )}
        </section>

        <section className="admin-analytics-card">
          <h3>Most viewed projects</h3>
          {overview.topProjects.length ? (
            <ol>
              {overview.topProjects.map((project) => (
                <li key={project.slug}>
                  <span>{project.name}</span>
                  <strong>{project.count.toLocaleString()}</strong>
                </li>
              ))}
            </ol>
          ) : (
            <p className="admin-empty">No project views recorded yet.</p>
          )}
        </section>

        <section className="admin-analytics-card">
          <h3>Daily activity</h3>
          {overview.daily.length ? (
            <ol>
              {overview.daily.map((day) => (
                <li key={day.date}>
                  <time dateTime={day.date}>{day.date}</time>
                  <strong>{day.count.toLocaleString()}</strong>
                </li>
              ))}
            </ol>
          ) : (
            <p className="admin-empty">No activity recorded in this period.</p>
          )}
        </section>
      </div>
    </section>
  );
}
