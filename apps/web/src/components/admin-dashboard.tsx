"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  AdminAnalyticsPanel,
  isAnalyticsOverview,
  type AnalyticsOverview,
} from "@/components/admin-analytics-panel";

type AdminSection =
  | "contact-submissions"
  | "projects"
  | "experiences"
  | "skills"
  | "articles"
  | "profile"
  | "analytics";

type AdminRecord = Record<string, unknown> & { id: string };
type AdminIdentity = { id: string; email: string; role: "admin" | "editor" };
type ContactRecord = AdminRecord & {
  name: string;
  email: string;
  company: string | null;
  inquiryType: string;
  subject: string;
  message: string;
  status: "new" | "read" | "archived";
  createdAt: string;
};

const apiBaseUrl =
  (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1")
    .replace(/\/+$/, "");

const sectionLabels: Record<AdminSection, string> = {
  "contact-submissions": "Messages",
  projects: "Projects",
  experiences: "Experience",
  skills: "Skills",
  articles: "Articles",
  profile: "Profile",
  analytics: "Analytics",
};

const templates: Partial<Record<AdminSection, Record<string, unknown>>> = {
  projects: {
    slug: "new-project",
    name: "",
    category: "Personal project",
    shortDescription: "",
    overview: "",
    problemStatement: "",
    solution: "",
    technicalChallenges: [],
    engineeringDecisions: [],
    screenshots: [],
    githubUrl: null,
    demoUrl: null,
    status: "draft",
    sortOrder: 0,
    skillNames: [],
  },
  experiences: {
    slug: "new-experience",
    company: "",
    role: "",
    location: "",
    projectName: "",
    projectSlug: null,
    startDate: "2026-01-01",
    endDate: null,
    summary: "",
    highlights: [],
    sortOrder: 0,
    skillNames: [],
  },
  skills: { name: "", category: "Frontend", sortOrder: 0 },
  articles: {
    slug: "new-article",
    title: "",
    excerpt: "",
    body: "",
    tags: [],
    status: "draft",
    publishedAt: null,
  },
};

class AdminApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "AdminApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAdminIdentity(value: unknown): value is AdminIdentity {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.email === "string" &&
    (value.role === "admin" || value.role === "editor")
  );
}

function isAdminRecord(value: unknown): value is AdminRecord {
  return isRecord(value) && typeof value.id === "string";
}

function isContactRecord(value: AdminRecord): value is ContactRecord {
  return (
    typeof value.name === "string" &&
    typeof value.email === "string" &&
    (typeof value.company === "string" || value.company === null) &&
    typeof value.inquiryType === "string" &&
    typeof value.subject === "string" &&
    typeof value.message === "string" &&
    (value.status === "new" ||
      value.status === "read" ||
      value.status === "archived") &&
    typeof value.createdAt === "string"
  );
}

async function apiRequest(
  path: string,
  options: { method?: string; body?: string } = {},
): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      method: options.method ?? "GET",
      credentials: "include",
      headers: options.body ? { "Content-Type": "application/json" } : undefined,
      body: options.body,
    });
  } catch {
    throw new AdminApiError("Unable to reach the admin API.", 0);
  }

  if (!response.ok) {
    let message = `Admin request failed (${response.status}).`;
    try {
      const body: unknown = await response.json();
      if (isRecord(body) && typeof body.message === "string") {
        message = body.message;
      } else if (
        isRecord(body) &&
        Array.isArray(body.message) &&
        body.message.every((item) => typeof item === "string")
      ) {
        message = body.message.join(" ");
      }
    } catch {
      message = `Admin request failed (${response.status}).`;
    }

    throw new AdminApiError(message, response.status);
  }

  if (response.status === 204) {
    return null;
  }

  try {
    return await response.json();
  } catch {
    throw new AdminApiError("Admin API returned an invalid response.", 502);
  }
}

function getRecordLabel(record: AdminRecord): string {
  for (const key of ["name", "title", "company", "slug", "email"]) {
    if (typeof record[key] === "string" && record[key]) {
      return record[key];
    }
  }
  return record.id;
}

function editableRecord(record: AdminRecord): Record<string, unknown> {
  const { id: _id, ...editable } = record;
  return editable;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "The request could not be completed.";
}

export function AdminDashboard() {
  const [admin, setAdmin] = useState<AdminIdentity | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [section, setSection] = useState<AdminSection>("contact-submissions");
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [analyticsOverview, setAnalyticsOverview] =
    useState<AnalyticsOverview | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [saving, setSaving] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/admin/auth/me")
      .then((value) => {
        if (!isAdminIdentity(value)) {
          throw new Error("Admin API returned an invalid session.");
        }
        if (active) {
          setAdmin(value);
          setLoadingRecords(true);
          if (value.role === "editor") {
            setSection("projects");
          }
        }
      })
      .catch((requestError: unknown) => {
        if (
          active &&
          (!(requestError instanceof AdminApiError) ||
            requestError.status !== 401)
        ) {
          setError(getErrorMessage(requestError));
        }
      })
      .finally(() => {
        if (active) {
          setCheckingSession(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!admin) {
      return;
    }

    let active = true;
    const requestPath =
      section === "analytics"
        ? "/admin/analytics/overview?days=30"
        : `/admin/${section}`;
    apiRequest(requestPath)
      .then((value) => {
        if (!active) {
          return;
        }

        if (section === "analytics") {
          if (!isAnalyticsOverview(value)) {
            throw new Error("Admin API returned invalid analytics data.");
          }
          setAnalyticsOverview(value);
          setRecords([]);
          setSelectedId(null);
          setDraft("");
          return;
        }

        setAnalyticsOverview(null);
        if (section === "profile") {
          if (!isAdminRecord(value)) {
            throw new Error("Admin API returned an invalid profile.");
          }
          setRecords([value]);
          setSelectedId(value.id);
          setDraft(JSON.stringify(editableRecord(value), null, 2));
          return;
        }

        if (
          !Array.isArray(value) ||
          !value.every(isAdminRecord) ||
          (section === "contact-submissions" &&
            !value.every(isContactRecord))
        ) {
          throw new Error("Admin API returned an invalid record list.");
        }
        setRecords(value);
        setSelectedId(null);
        setDraft("");
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(getErrorMessage(requestError));
          if (
            requestError instanceof AdminApiError &&
            requestError.status === 401
          ) {
            setAdmin(null);
          }
        }
      })
      .finally(() => {
        if (active) {
          setLoadingRecords(false);
        }
      });

    return () => {
      active = false;
    };
  }, [admin, refreshKey, section]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const value = await apiRequest("/admin/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      if (!isAdminIdentity(value)) {
        throw new Error("Admin API returned an invalid session.");
      }
      setAdmin(value);
      setLoadingRecords(true);
      setSection(value.role === "admin" ? "contact-submissions" : "projects");
      setPassword("");
      setSuccess("Signed in successfully.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    setError("");
    try {
      await apiRequest("/admin/auth/logout", { method: "POST" });
      setAdmin(null);
      setRecords([]);
      setDraft("");
      setSuccess("Signed out.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  function selectRecord(record: AdminRecord) {
    setSelectedId(record.id);
    setDraft(JSON.stringify(editableRecord(record), null, 2));
    setError("");
    setSuccess("");
  }

  function startNewRecord() {
    const template = templates[section];
    if (!template) {
      return;
    }

    setSelectedId(null);
    setDraft(JSON.stringify(template, null, 2));
    setError("");
    setSuccess("");
  }

  async function handleSave() {
    setError("");
    setSuccess("");

    let payload: unknown;
    try {
      payload = JSON.parse(draft);
    } catch {
      setError("The editor contains invalid JSON.");
      return;
    }
    if (!isRecord(payload)) {
      setError("The editor must contain a JSON object.");
      return;
    }

    const isProfile = section === "profile";
    const method = isProfile ? "PUT" : selectedId ? "PUT" : "POST";
    const path = isProfile
      ? "/admin/profile"
      : `/admin/${section}${selectedId ? `/${selectedId}` : ""}`;
    setSaving(true);

    try {
      await apiRequest(path, { method, body: JSON.stringify(payload) });
      setSuccess("Changes saved.");
      setLoadingRecords(true);
      setRefreshKey((key) => key + 1);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      if (
        requestError instanceof AdminApiError &&
        requestError.status === 401
      ) {
        setAdmin(null);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!selectedId || section === "profile") {
      return;
    }
    if (!window.confirm("Delete this record? This action cannot be undone.")) {
      return;
    }

    setError("");
    setSuccess("");
    setSaving(true);
    try {
      await apiRequest(`/admin/${section}/${selectedId}`, {
        method: "DELETE",
      });
      setSelectedId(null);
      setDraft("");
      setSuccess("Record deleted.");
      setLoadingRecords(true);
      setRefreshKey((key) => key + 1);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  async function updateSubmissionStatus(
    submission: ContactRecord,
    status: ContactRecord["status"],
  ) {
    setError("");
    setSuccess("");
    try {
      await apiRequest(`/admin/contact-submissions/${submission.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setSuccess("Message status updated.");
      setLoadingRecords(true);
      setRefreshKey((key) => key + 1);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  if (checkingSession) {
    return (
      <div aria-live="polite" className="admin-loading" role="status">
        Checking admin session...
      </div>
    );
  }

  if (!admin) {
    return (
      <section aria-labelledby="admin-login-title" className="admin-login-card">
        <p className="section-kicker">Private workspace</p>
        <h2 id="admin-login-title">Admin sign in</h2>
        <p>Use the account provisioned for this portfolio.</p>
        <form className="contact-form" onSubmit={handleLogin}>
          <label className="form-field">
            <span>Email</span>
            <input
              autoComplete="username"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </label>
          <label className="form-field">
            <span>Password</span>
            <input
              autoComplete="current-password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </label>
          <button className="button-primary" disabled={saving} type="submit">
            {saving ? "Signing in..." : "Sign in"}
          </button>
        </form>
        {error ? (
          <p aria-live="assertive" className="admin-message admin-error" role="alert">
            {error}
          </p>
        ) : null}
      </section>
    );
  }

  const visibleSections = (Object.keys(sectionLabels) as AdminSection[]).filter(
    (key) =>
      (key !== "contact-submissions" && key !== "analytics") ||
      admin.role === "admin",
  );

  return (
    <section aria-labelledby="admin-dashboard-title" className="admin-dashboard">
      <header className="admin-dashboard-header">
        <div>
          <p className="section-kicker">{admin.role} account</p>
          <h2 id="admin-dashboard-title">Portfolio workspace</h2>
          <p>{admin.email}</p>
        </div>
        <button className="button-secondary" onClick={handleLogout} type="button">
          Sign out
        </button>
      </header>

      <nav aria-label="Admin sections" className="admin-tabs">
        {visibleSections.map((item) => (
          <button
            aria-current={section === item ? "page" : undefined}
            className={section === item ? "admin-tab is-active" : "admin-tab"}
            key={item}
            onClick={() => {
              setLoadingRecords(true);
              setSection(item);
              setError("");
              setSuccess("");
            }}
            type="button"
          >
            {sectionLabels[item]}
          </button>
        ))}
      </nav>

      {error ? (
        <p aria-live="assertive" className="admin-message admin-error" role="alert">
          {error}
        </p>
      ) : null}
      {success ? (
        <p aria-live="polite" className="admin-message admin-success" role="status">
          {success}
        </p>
      ) : null}

      {section === "analytics" ? (
        <AdminAnalyticsPanel
          loading={loadingRecords}
          overview={analyticsOverview}
        />
      ) : section === "contact-submissions" ? (
        <div className="admin-message-list">
          <div className="admin-section-heading">
            <h3>Recent contact submissions</h3>
            <p>Showing up to 50 newest messages.</p>
          </div>
          {loadingRecords ? <p>Loading messages...</p> : null}
          {!loadingRecords && records.length === 0 ? (
            <p className="admin-empty">No contact submissions yet.</p>
          ) : null}
          {records.filter(isContactRecord).map((submission) => (
            <article className="admin-message-card" key={submission.id}>
              <div className="admin-message-card-heading">
                <div>
                  <h4>{submission.subject}</h4>
                  <p>
                    {submission.name} ·{" "}
                    <a href={`mailto:${submission.email}`}>{submission.email}</a>
                    {submission.company ? ` · ${submission.company}` : ""}
                  </p>
                </div>
                <time dateTime={submission.createdAt}>
                  {new Date(submission.createdAt).toLocaleString()}
                </time>
              </div>
              <p>{submission.message}</p>
              <div className="admin-message-card-footer">
                <span>{submission.inquiryType}</span>
                <label>
                  <span className="sr-only">Submission status</span>
                  <select
                      onChange={(event) => {
                        const status = event.target.value;
                        if (
                          status === "new" ||
                          status === "read" ||
                          status === "archived"
                        ) {
                          void updateSubmissionStatus(submission, status);
                        }
                      }}
                    value={submission.status}
                  >
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="archived">Archived</option>
                  </select>
                </label>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="admin-content-grid">
          {section !== "profile" ? (
            <aside aria-label={`${sectionLabels[section]} records`} className="admin-record-list">
              <div className="admin-section-heading">
                <h3>{sectionLabels[section]}</h3>
                <button
                  className="button-secondary"
                  onClick={startNewRecord}
                  type="button"
                >
                  Add new
                </button>
              </div>
              {loadingRecords ? <p>Loading records...</p> : null}
              {!loadingRecords && records.length === 0 ? (
                <p className="admin-empty">No records yet.</p>
              ) : null}
              {records.map((record) => (
                <button
                  aria-current={selectedId === record.id ? "true" : undefined}
                  className={
                    selectedId === record.id
                      ? "admin-record is-selected"
                      : "admin-record"
                  }
                  key={record.id}
                  onClick={() => selectRecord(record)}
                  type="button"
                >
                  <span>{getRecordLabel(record)}</span>
                  <small>{record.id.slice(0, 8)}</small>
                </button>
              ))}
            </aside>
          ) : null}

          <div className="admin-editor">
            <div className="admin-section-heading">
              <div>
                <h3>
                  {section === "profile"
                    ? "Profile information"
                    : selectedId
                      ? "Edit record"
                      : "New record"}
                </h3>
                <p>JSON fields are validated by the API before saving.</p>
              </div>
              <div className="admin-editor-actions">
                {selectedId && section !== "profile" ? (
                  <button
                    className="button-danger"
                    disabled={saving}
                    onClick={handleDelete}
                    type="button"
                  >
                    Delete
                  </button>
                ) : null}
                <button
                  className="button-primary"
                  disabled={saving || !draft}
                  onClick={handleSave}
                  type="button"
                >
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </div>
            </div>
            {loadingRecords ? <p>Loading editor...</p> : null}
            <label className="admin-json-field">
              <span className="sr-only">Record JSON</span>
              <textarea
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                disabled={loadingRecords}
                onChange={(event) => setDraft(event.target.value)}
                spellCheck={false}
                value={draft}
              />
            </label>
          </div>
        </div>
      )}
    </section>
  );
}
