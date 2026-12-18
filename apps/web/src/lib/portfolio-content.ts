import "server-only";
import { cache } from "react";
import {
  experiences as localExperiences,
  profile as localProfile,
  projects as localProjects,
  skillGroups as localSkillGroups,
} from "@/lib/portfolio-data";

export type PortfolioProject = {
  slug: string;
  number: string;
  name: string;
  category: string;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: { note: string; steps: readonly string[] };
  challenges: readonly string[];
  decisions: readonly string[];
  stack: readonly string[];
  status?: string;
  experienceSlug?: string;
  screenshots: readonly ProjectScreenshot[];
  githubUrl: string | null;
  demoUrl: string | null;
};

type ProjectScreenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export type PortfolioExperience = {
  slug: string;
  company: string;
  role: string;
  location: string;
  project: string;
  projectSlug: string | null;
  period: string;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
};

export type PortfolioSkillGroup = {
  title: string;
  status: string;
  detail: string;
  skills: readonly string[];
};

export type PortfolioArticle = {
  slug: string;
  title: string;
  excerpt: string;
  body: string | null;
  tags: readonly string[];
  publishedAt: string;
};

type ResourceResult<T, F> =
  | { value: T; usedFallback: false }
  | { value: F; usedFallback: true };

type PublicProfileResponse = {
  name: string;
  title: string;
  email: string;
  location: string;
  summary: string;
  socialLinks: { github?: string; linkedin?: string };
};

type PublicProjectResponse = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  technicalChallenges: string[];
  engineeringDecisions: string[];
  screenshots: ProjectScreenshot[];
  githubUrl: string | null;
  demoUrl: string | null;
  status: "published" | "in_progress";
  skills: string[];
};

type PublicExperienceResponse = {
  slug: string;
  company: string;
  role: string;
  location: string;
  projectSlug: string | null;
  projectName: string;
  startDate: string;
  endDate: string | null;
  summary: string;
  highlights: string[];
  skills: string[];
};

type PublicSkillResponse = { name: string; category: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}

function isHttpUrl(value: unknown): value is string {
  if (!isString(value)) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function isEmailAddress(value: unknown): value is string {
  return (
    isString(value) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  );
}

function isSlug(value: unknown): value is string {
  return isString(value) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function isScreenshotSource(value: unknown): value is string {
  if (!isString(value)) {
    return false;
  }

  const isLocalAsset =
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\") &&
    !value.split("/").includes("..");

  return isLocalAsset || isHttpUrl(value);
}

function isDateOnly(value: unknown): value is string {
  return (
    isString(value) &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(`${value}T00:00:00.000Z`))
  );
}

function isScreenshot(value: unknown): value is ProjectScreenshot {
  return (
    isRecord(value) &&
    isScreenshotSource(value.src) &&
    isString(value.alt) &&
    (value.caption === undefined || isString(value.caption))
  );
}

function isPublicProfile(value: unknown): value is PublicProfileResponse {
  if (!isRecord(value) || !isRecord(value.socialLinks)) {
    return false;
  }

  return (
    isString(value.name) &&
    isString(value.title) &&
    isEmailAddress(value.email) &&
    isString(value.location) &&
    isString(value.summary) &&
    (value.socialLinks.github === undefined ||
      isHttpUrl(value.socialLinks.github)) &&
    (value.socialLinks.linkedin === undefined ||
      isHttpUrl(value.socialLinks.linkedin))
  );
}

function isPublicProject(value: unknown): value is PublicProjectResponse {
  return (
    isRecord(value) &&
    isSlug(value.slug) &&
    isString(value.name) &&
    isString(value.category) &&
    isString(value.shortDescription) &&
    isString(value.overview) &&
    isString(value.problemStatement) &&
    isString(value.solution) &&
    isStringArray(value.technicalChallenges) &&
    isStringArray(value.engineeringDecisions) &&
    Array.isArray(value.screenshots) &&
    value.screenshots.every(isScreenshot) &&
    (value.githubUrl === null || isHttpUrl(value.githubUrl)) &&
    (value.demoUrl === null || isHttpUrl(value.demoUrl)) &&
    (value.status === "published" || value.status === "in_progress") &&
    isStringArray(value.skills)
  );
}

function isPublicExperience(value: unknown): value is PublicExperienceResponse {
  return (
    isRecord(value) &&
    isSlug(value.slug) &&
    isString(value.company) &&
    isString(value.role) &&
    isString(value.location) &&
    (value.projectSlug === null || isSlug(value.projectSlug)) &&
    isString(value.projectName) &&
    isDateOnly(value.startDate) &&
    (value.endDate === null || isDateOnly(value.endDate)) &&
    isString(value.summary) &&
    isStringArray(value.highlights) &&
    isStringArray(value.skills)
  );
}

function isPublicSkill(value: unknown): value is PublicSkillResponse {
  return (
    isRecord(value) && isString(value.name) && isString(value.category)
  );
}

function isPublicArticle(value: unknown): value is PortfolioArticle {
  return (
    isRecord(value) &&
    isSlug(value.slug) &&
    isString(value.title) &&
    isString(value.excerpt) &&
    (value.body === null || isString(value.body)) &&
    isStringArray(value.tags) &&
    isString(value.publishedAt) &&
    !Number.isNaN(Date.parse(value.publishedAt))
  );
}

function getApiUrl(path: string): string {
  const baseUrl =
    process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!baseUrl) {
    throw new Error("API_BASE_URL is not configured.");
  }

  return `${baseUrl.replace(/\/+$/, "")}/${path}`;
}

async function loadResource<T, F>(
  path: string,
  fallback: F,
  isExpectedShape: (value: unknown) => value is T,
): Promise<ResourceResult<T, F>> {
  try {
    const response = await fetch(getApiUrl(path), {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      throw new Error(`Portfolio API returned HTTP ${response.status}.`);
    }

    const value: unknown = await response.json();
    if (!isExpectedShape(value)) {
      throw new Error("Portfolio API returned an unexpected response shape.");
    }

    return { value, usedFallback: false };
  } catch (error) {
    console.error(
      `[portfolio-content] Could not load /${path}; using bundled content.`,
      error,
    );
    return { value: fallback, usedFallback: true };
  }
}

function toLocalProjects(): PortfolioProject[] {
  return localProjects.map((project, index) => ({
    slug: project.slug,
    number: project.number ?? String(index + 1).padStart(2, "0"),
    name: project.name,
    category: project.category,
    shortDescription: project.shortDescription,
    overview: project.overview,
    problem: project.problem,
    solution: project.solution,
    architecture: project.architecture,
    challenges: project.challenges,
    decisions: project.decisions,
    stack: project.stack,
    status: "status" in project ? project.status : undefined,
    experienceSlug:
      "experienceSlug" in project ? project.experienceSlug : undefined,
    screenshots: [],
    githubUrl: null,
    demoUrl: null,
  }));
}

function toLocalExperiences(): PortfolioExperience[] {
  return localExperiences.map((experience) => ({
    slug: experience.slug,
    company: experience.company,
    role: experience.role,
    location: experience.location,
    project: experience.project,
    projectSlug: experience.slug,
    period: experience.period,
    summary: experience.summary,
    highlights: experience.highlights,
    stack: experience.stack,
  }));
}

function mapProjects(records: PublicProjectResponse[]): PortfolioProject[] {
  return records.map((record, index) => {
    const localProject = localProjects.find(
      (project) => project.slug === record.slug,
    );

    return {
      slug: record.slug,
      number:
        localProject?.number ?? String(index + 1).padStart(2, "0"),
      name: record.name,
      category: record.category,
      shortDescription: record.shortDescription,
      overview: record.overview,
      problem: record.problemStatement,
      solution: record.solution,
      architecture: localProject?.architecture ?? {
        note: "Architecture details are not part of this public project record.",
        steps: [],
      },
      challenges: record.technicalChallenges,
      decisions: record.engineeringDecisions,
      stack: record.skills,
      status:
        record.status === "in_progress" ? "In progress" : undefined,
      experienceSlug:
        localProject && "experienceSlug" in localProject
          ? localProject.experienceSlug
          : undefined,
      screenshots: record.screenshots,
      githubUrl: record.githubUrl,
      demoUrl: record.demoUrl,
    };
  });
}

function formatMonth(value: string): string {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00.000Z`));
}

function mapExperiences(records: PublicExperienceResponse[]): PortfolioExperience[] {
  return records.map((record) => ({
    slug: record.slug,
    company: record.company,
    role: record.role,
    location: record.location,
    project: record.projectName,
    projectSlug: record.projectSlug,
    period: `${formatMonth(record.startDate)} — ${
      record.endDate ? formatMonth(record.endDate) : "Present"
    }`,
    summary: record.summary,
    highlights: record.highlights,
    stack: record.skills,
  }));
}

function mapProfile(record: PublicProfileResponse) {
  return {
    ...localProfile,
    name: record.name,
    title: record.title,
    email: record.email,
    location: record.location,
    summary: record.summary,
    heroIntro: record.summary,
    github: record.socialLinks.github ?? localProfile.github,
    linkedin: record.socialLinks.linkedin ?? localProfile.linkedin,
  };
}

function mapSkillGroups(
  records: PublicSkillResponse[],
): PortfolioSkillGroup[] {
  const backendCategories = new Map<string, string[]>();
  for (const skill of records) {
    const names = backendCategories.get(skill.category) ?? [];
    names.push(skill.name);
    backendCategories.set(skill.category, names);
  }

  const dataInfrastructure = backendCategories.get("Databases & cloud") ?? [];
  const infrastructureNames = new Set([
    "Docker",
    "Kafka",
    "Microsoft Azure",
    "CI/CD",
  ]);
  const frontend = backendCategories.get("Frontend") ?? [];
  const backend = backendCategories.get("Backend & APIs") ?? [];

  return localSkillGroups.map((group) => {
    const local: PortfolioSkillGroup = {
      title: group.title,
      status: group.status,
      detail: group.detail,
      skills: [...group.skills],
    };

    switch (group.title) {
      case "Frontend":
        return { ...local, skills: frontend };
      case "Backend":
        return { ...local, skills: backend };
      case "Databases":
        return {
          ...local,
          skills: dataInfrastructure.filter(
            (name) => !infrastructureNames.has(name),
          ),
        };
      case "Infrastructure":
        return {
          ...local,
          skills: dataInfrastructure.filter((name) =>
            infrastructureNames.has(name),
          ),
        };
      default:
        return local;
    }
  });
}

function getLocalSkillGroups(): PortfolioSkillGroup[] {
  return localSkillGroups.map((group) => ({
    title: group.title,
    status: group.status,
    detail: group.detail,
    skills: [...group.skills],
  }));
}

export const getPortfolioContent = cache(async () => {
  const [profileResult, projectsResult, experiencesResult, skillsResult] =
    await Promise.all([
      loadResource<PublicProfileResponse, typeof localProfile>(
        "profile",
        localProfile,
        isPublicProfile,
      ),
      loadResource<PublicProjectResponse[], PortfolioProject[]>(
        "projects",
        toLocalProjects(),
        (value): value is PublicProjectResponse[] =>
          Array.isArray(value) && value.every(isPublicProject),
      ),
      loadResource(
        "experiences",
        toLocalExperiences(),
        (value): value is PublicExperienceResponse[] =>
          Array.isArray(value) && value.every(isPublicExperience),
      ),
      loadResource<PublicSkillResponse[], PortfolioSkillGroup[]>(
        "skills",
        getLocalSkillGroups(),
        (value): value is PublicSkillResponse[] =>
          Array.isArray(value) && value.every(isPublicSkill),
      ),
    ]);

  return {
    profile: profileResult.usedFallback
      ? profileResult.value
      : mapProfile(profileResult.value),
    projects: projectsResult.usedFallback
      ? projectsResult.value
      : mapProjects(projectsResult.value),
    experiences: experiencesResult.usedFallback
      ? experiencesResult.value
      : mapExperiences(experiencesResult.value),
    skillGroups: skillsResult.usedFallback
      ? skillsResult.value
      : mapSkillGroups(skillsResult.value),
    usedFallback: [
      profileResult,
      projectsResult,
      experiencesResult,
      skillsResult,
    ].some((result) => result.usedFallback),
  };
});

export const getPublishedArticles = cache(async () => {
  const result = await loadResource<PortfolioArticle[], PortfolioArticle[]>(
    "articles",
    [],
    (value): value is PortfolioArticle[] =>
      Array.isArray(value) && value.every(isPublicArticle),
  );

  return { articles: result.value, usedFallback: result.usedFallback };
});

export const getPublishedArticle = cache(
  async (slug: string): Promise<PortfolioArticle | null> => {
    const response = await fetch(
      getApiUrl(`articles/${encodeURIComponent(slug)}`),
      {
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      },
    );

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Portfolio API returned HTTP ${response.status}.`);
    }

    const value: unknown = await response.json();
    if (!isPublicArticle(value)) {
      throw new Error("Portfolio API returned an unexpected article response.");
    }

    return value;
  },
);
