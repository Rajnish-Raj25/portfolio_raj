import { PageHeading } from "@/components/page-heading";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SiteLayout } from "@/components/site-layout";
import { ContentSourceNotice } from "@/components/content-source-notice";
import { getPortfolioContent } from "@/lib/portfolio-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "Projects",
  "Selected work across CRM, tax, learning, and backend engineering.",
  "/projects",
);

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const { projects, usedFallback } = await getPortfolioContent();

  return (
    <SiteLayout>
      <div className="site-shell">
        <PageHeading
          description="Case studies based on my professional experience and current learning. Confidential product details are intentionally excluded."
          eyebrow="Selected work"
          title="Projects built around real workflows."
        />
        <div className="page-content">
          <ContentSourceNotice usedFallback={usedFallback} />
          <Reveal>
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  total={projects.length}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </SiteLayout>
  );
}
