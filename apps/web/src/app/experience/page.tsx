import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { Reveal } from "@/components/reveal";
import { SiteLayout } from "@/components/site-layout";
import { ContentSourceNotice } from "@/components/content-source-notice";
import { getPortfolioContent } from "@/lib/portfolio-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "Experience",
  "Career history and product experience for Rajnish Raj.",
  "/experience",
);

export const dynamic = "force-dynamic";

export default async function ExperiencePage() {
  const { experiences, usedFallback } = await getPortfolioContent();

  return (
    <SiteLayout>
      <div className="site-shell">
        <PageHeading
          description="Professional experience across enterprise tax compliance, CRM, and learning platforms."
          eyebrow="Career timeline"
          title="Learning by building products that matter."
        />
        <div className="page-content">
          <ContentSourceNotice usedFallback={usedFallback} />
          <Reveal className="timeline">
            {experiences.map((experience) => (
              <article className="experience-card" key={experience.company}>
                <div className="experience-date">{experience.period}</div>
                <div className="experience-main">
                  <h3>{experience.role}</h3>
                  <p className="experience-company">
                    {experience.company} · {experience.location}
                  </p>
                  <p>
                    <strong>{experience.project}</strong>
                  </p>
                  <ul>
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {experience.stack.map((technology) => (
                      <span className="tag" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                  {experience.projectSlug ? (
                    <Link
                      className="card-link"
                      href={`/projects/${experience.projectSlug}`}
                    >
                      Related case study{" "}
                      <ArrowUpRight aria-hidden="true" size={14} />
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </SiteLayout>
  );
}
