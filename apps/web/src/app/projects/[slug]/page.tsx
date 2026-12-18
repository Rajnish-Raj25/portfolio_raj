import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentSourceNotice } from "@/components/content-source-notice";
import { PageHeading } from "@/components/page-heading";
import { Reveal } from "@/components/reveal";
import { SiteLayout } from "@/components/site-layout";
import { getPortfolioContent } from "@/lib/portfolio-content";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { projects } = await getPortfolioContent();
  const project = projects.find((item) => item.slug === slug);

  return project
    ? {
        title: project.name,
        description: project.shortDescription,
        alternates: { canonical: `/projects/${project.slug}` },
        openGraph: {
          title: `${project.name} | Rajnish Raj`,
          description: project.shortDescription,
          url: `/projects/${project.slug}`,
          type: "website",
        },
      }
    : {};
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projects, experiences, usedFallback } = await getPortfolioContent();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedExperience = experiences.find(
    (experience) => experience.projectSlug === project.slug,
  );

  return (
    <SiteLayout>
      <div className="site-shell">
        <PageHeading
          description={project.shortDescription}
          eyebrow={project.category}
          title={project.name}
        />
        <div className="page-content">
          <ContentSourceNotice usedFallback={usedFallback} />
          <Reveal>
            <Link className="card-link" href="/projects">
              <ArrowLeft aria-hidden="true" size={14} /> All projects
            </Link>
            <div className="project-notice">
              This case study shares only information suitable for a public
              portfolio. No company screenshots or confidential implementation
              details are included.
            </div>
            <div className="case-study">
              <h2>Overview</h2>
              <div className="case-study-body">
                <h3>Context & contribution</h3>
                <p>{project.overview}</p>
                <p>{project.problem}</p>
              </div>
            </div>
            <div className="case-study">
              <h2>Solution & architecture</h2>
              <div className="case-study-body">
                <p>{project.solution}</p>
                {relatedExperience ? (
                  <p>
                    My role: {relatedExperience.role} at {relatedExperience.company}.
                    {` ${relatedExperience.period}`}
                  </p>
                ) : null}
              </div>
            </div>
            <section aria-labelledby="project-architecture-title" className="project-meta">
              <h2 id="project-architecture-title">System context</h2>
              <p>{project.architecture.note}</p>
              {project.architecture.steps.length > 0 ? (
                <ol aria-label="High-level project flow" className="architecture-flow">
                  {project.architecture.steps.map((step, index) => (
                    <li className="architecture-step" key={step}>
                      <span aria-hidden="true" className="architecture-step-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              ) : null}
            </section>
            <div className="case-study">
              <h2>Technical challenges</h2>
              <div className="case-study-body">
                <ul>
                  {project.challenges.map((challenge) => (
                    <li key={challenge}>{challenge}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="case-study">
              <h2>Engineering decisions</h2>
              <div className="case-study-body">
                <ul>
                  {project.decisions.map((decision) => (
                    <li key={decision}>{decision}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="project-meta">
              <h2>Technology stack</h2>
              <div className="tag-list">
                {project.stack.map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>
            <div className="project-meta">
              <h2>Visuals & links</h2>
              {project.screenshots.length > 0 ? (
                <div className="project-screenshot-grid">
                  {project.screenshots.map((screenshot) => (
                    <figure className="project-screenshot" key={screenshot.src}>
                      {screenshot.src.startsWith("/") &&
                      !screenshot.src.startsWith("//") ? (
                        <Image
                          alt={screenshot.alt}
                          height={675}
                          sizes="(max-width: 760px) 100vw, 760px"
                          src={screenshot.src}
                          width={1200}
                        />
                      ) : (
                        <a
                          href={screenshot.src}
                          rel="noreferrer"
                          target="_blank"
                        >
                          Open screenshot: {screenshot.alt}
                        </a>
                      )}
                      {screenshot.caption ? (
                        <figcaption>{screenshot.caption}</figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              ) : (
                <p>No public screenshots are available for this project.</p>
              )}
              <div className="project-external-links">
                {project.githubUrl ? (
                  <a
                    className="card-link"
                    href={project.githubUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    GitHub <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                ) : null}
                {project.demoUrl ? (
                  <a
                    className="card-link"
                    href={project.demoUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Live demo <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                ) : null}
                {!project.githubUrl && !project.demoUrl ? (
                  <p>No public source-code or demo links are available.</p>
                ) : null}
              </div>
              {project.slug === "taskflow" ? (
                <p>
                  This project is in progress; implementation details and public
                  links will be added when available.
                </p>
              ) : null}
            </div>
            <Link className="card-link" href="/projects">
              Back to all projects <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </Reveal>
        </div>
      </div>
    </SiteLayout>
  );
}
