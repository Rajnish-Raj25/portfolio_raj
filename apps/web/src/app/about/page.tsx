import { PageHeading } from "@/components/page-heading";
import { Reveal } from "@/components/reveal";
import { SiteLayout } from "@/components/site-layout";
import { ContentSourceNotice } from "@/components/content-source-notice";
import { getPortfolioContent } from "@/lib/portfolio-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "About",
  "About Rajnish Raj, a frontend-focused full-stack developer.",
  "/about",
);

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { profile, skillGroups, usedFallback } = await getPortfolioContent();

  return (
    <SiteLayout>
      <div className="site-shell">
        <PageHeading
          description="I build clear, dependable product experiences—and keep expanding my skills across the stack."
          eyebrow="About me"
          title="A product-minded engineer with a frontend foundation."
        />
        <div className="page-content">
          <ContentSourceNotice usedFallback={usedFallback} />
          <Reveal>
            <section aria-label="Profile" className="about-grid">
              <div className="about-copy">
                <p>{profile.summary}</p>
                <p>
                  I&apos;ve worked on enterprise CRM, education, and tax compliance
                  products. Across those domains, I&apos;ve contributed to reusable
                  component systems, responsive interfaces, complex workflows, and
                  API integrations.
                </p>
                <p>
                  I&apos;m continuing to grow in backend engineering, system design,
                  databases, and distributed systems while building on my
                  experience in frontend architecture and performance.
                </p>
              </div>
              <div className="fact-list">
                <div className="fact-row">
                  <span>Location</span>
                  <span>{profile.location}</span>
                </div>
                <div className="fact-row">
                  <span>Experience</span>
                  <span>Nearly 5 years</span>
                </div>
                <div className="fact-row">
                  <span>Current role</span>
                  <span>Full Stack Developer · EY</span>
                </div>
                <div className="fact-row">
                  <span>Education</span>
                  <span>B.Tech, Electronics & Communications</span>
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="about-skills-title" className="section">
              <p className="section-kicker">What I work with</p>
              <h2 className="detail-section-title" id="about-skills-title">
                Skills & tools
              </h2>
              <div className="skill-grid">
                {skillGroups.map((group) => (
                  <article className="skill-card" key={group.title}>
                    <span className="expertise-status">{group.status}</span>
                    <h3>{group.title}</h3>
                    <p>{group.detail}</p>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="education-title" className="section">
              <p className="section-kicker">Education</p>
              <div className="education-card">
                <div>
                  <h3 id="education-title">
                    B.Tech · Electronics and Communications Engineering
                  </h3>
                  {/* <p>LNCT Bhopal</p> */}
                </div>
                {/* <span>August 2017 — July 2021</span> */}
                <span>LNCT Bhopal</span>

              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </SiteLayout>
  );
}
