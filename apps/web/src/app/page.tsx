import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Braces,
  Database,
  CodeXml,
  Layers3,
  Mail,
  Network,
  PanelsTopLeft,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { AiEngineeringCards } from "@/components/ai-engineering-cards";
import { ContentSourceNotice } from "@/components/content-source-notice";
import { ExperienceList } from "@/components/experience-list";
import { ProjectCard } from "@/components/project-card";
import { ProfileImage } from "@/components/profile-image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SiteLayout } from "@/components/site-layout";
import { getPortfolioContent } from "@/lib/portfolio-content";
import { engineeringPrinciples } from "@/lib/portfolio-data";

const homeDescription =
  "Full Stack Software Engineer building enterprise products across CRM, learning, and tax compliance, and exploring AI-powered software experiences.";

export const metadata: Metadata = {
  title: { absolute: "Rajnish Raj | Full Stack Software Engineer" },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Rajnish Raj | Full Stack Software Engineer",
    description: homeDescription,
    url: "/",
    type: "website",
  },
};

const skillIcons = [
  PanelsTopLeft,
  Braces,
  Database,
  Workflow,
  BrainCircuit,
  Network,
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { profile, projects, experiences, skillGroups, usedFallback } =
    await getPortfolioContent();
  const currentExperience = experiences.find((experience) =>
    experience.period.endsWith("Present"),
  );

  return (
    <SiteLayout>
      <div className="site-shell">
        <ContentSourceNotice usedFallback={usedFallback} />
        <section aria-labelledby="hero-title" className="hero">
          <Reveal className="hero-copy-block">
            <p className="eyebrow">
              <span aria-hidden="true" className="eyebrow-dot" />
              {profile.title} <span className="eyebrow-divider">/</span>{" "}
              {profile.location}
            </p>
            <h1 id="hero-title">
              Engineering scalable products.
              <span>Building intelligent experiences.</span>
            </h1>
            <p className="hero-copy">{profile.heroIntro}</p>
            <div className="hero-actions">
              <Link
                className="button-primary"
                data-analytics-event="cta_click"
                data-analytics-label="explore-work"
                href="/projects"
              >
                Explore My Work <ArrowRight aria-hidden="true" size={15} />
              </Link>
              <a
                className="button-secondary"
                data-analytics-event="resume_download"
                data-analytics-label="resume"
                download
                href={profile.resume}
              >
                Download Resume <ArrowDown aria-hidden="true" size={14} />
              </a>
              <Link
                className="button-text"
                data-analytics-event="cta_click"
                data-analytics-label="contact"
                href="/contact"
              >
                Let&apos;s Connect <ArrowUpRight aria-hidden="true" size={14} />
              </Link>
            </div>
            <div aria-label="Social profiles" className="hero-socials">
              <a href={profile.linkedin} rel="noreferrer" target="_blank">
                <span className="social-icon">in</span> LinkedIn
              </a>
              <a href={profile.github} rel="noreferrer" target="_blank">
                <CodeXml aria-hidden="true" size={14} /> GitHub
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail aria-hidden="true" size={14} /> Email
              </a>
            </div>
          </Reveal>

          <Reveal className="hero-portrait">
            <div aria-hidden="true" className="hero-portrait-grid" />
            <div aria-hidden="true" className="hero-graphic">
              <span className="hero-graphic-orbit" />
              <span className="hero-graphic-orbit hero-graphic-orbit-inner" />
              <span className="hero-graphic-node hero-graphic-node-code">
                <CodeXml size={19} />
              </span>
              <span className="hero-graphic-node hero-graphic-node-data">
                <Database size={18} />
              </span>
            </div>
            <ProfileImage
              alt="Rajnish Raj, Full Stack Software Engineer"
              src={profile.image}
            />
            <div className="floating-badge badge-frontend">
              <span aria-hidden="true" className="badge-pulse" />
              React · Next.js
            </div>
            <div className="floating-badge badge-backend">
              TypeScript · APIs
            </div>
            <div className="portrait-caption">
              <span>Product engineering</span>
              <span>Bengaluru, India</span>
            </div>
          </Reveal>
        </section>

        <Reveal>
          <section aria-labelledby="about-title" className="section">
            <SectionHeading
              description="I work across the frontend and backend to deliver practical, maintainable product experiences."
              eyebrow="About me"
              id="about-title"
              title="Thoughtful engineering, from interface to API."
            />
            <div className="about-grid">
              <div className="about-copy">
                <p>{profile.summary}</p>
                <p>
                  My work spans frontend architecture, complex business workflows,
                  API development and integration, and performance engineering. I
                  enjoy turning detailed requirements into clear, responsive
                  interfaces.
                </p>
                <Link className="card-link" href="/about">
                  More about me <ArrowUpRight aria-hidden="true" size={14} />
                </Link>
              </div>
              <div className="fact-list">
                <div className="fact-row">
                  <span>Current role</span>
                  <span>
                    {currentExperience
                      ? `${currentExperience.role} · ${currentExperience.company}`
                      : "Not currently listed"}
                  </span>
                </div>
                <div className="fact-row">
                  <span>Product domains</span>
                  <span>CRM · Learning · Tax</span>
                </div>
                <div className="fact-row">
                  <span>Education</span>
                  <span>B.Tech · Electronics & Communications</span>
                </div>
                <div className="fact-row">
                  <span>Next frontier</span>
                  <span>AI systems · Backend engineering</span>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="skills-title" className="section">
            <SectionHeading
              description="A clear view of my professional toolkit and the technologies I’m currently exploring."
              eyebrow="Technical expertise"
              id="skills-title"
              title="The tools behind the work."
            />
            <div className="expertise-grid">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[index];
                return (
                  <article className="expertise-card" key={group.title}>
                    <div className="expertise-card-header">
                      <span className="skill-icon">
                        <Icon aria-hidden="true" size={17} />
                      </span>
                      <span className="expertise-status">{group.status}</span>
                    </div>
                    <h3>{group.title}</h3>
                    <p>{group.detail}</p>
                    <div className="tag-list">
                      {group.skills.map((skill) => (
                        <span className="tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="projects-title" className="section">
            <SectionHeading
              description="Selected work across enterprise CRM, tax compliance, education, and a backend project in progress."
              eyebrow="Selected projects"
              id="projects-title"
              title="Products shaped around real workflows."
            />
            <div className="project-grid">
              {projects.slice(0, 4).map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  total={projects.length}
                />
              ))}
            </div>
            <Link className="card-link" href="/projects">
              View all projects <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="experience-title" className="section">
            <SectionHeading
              description="My career so far, with dates and experience details based on my resume."
              eyebrow="Experience"
              id="experience-title"
              title="Growing through meaningful work."
            />
            <ExperienceList experiences={experiences} />
            <Link className="card-link" href="/experience">
              Explore my experience <ArrowRight aria-hidden="true" size={14} />
            </Link>
            <span className="sr-only">{experiences.length} roles listed</span>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="ai-title" className="section ai-section">
            <SectionHeading
              description="I’m exploring these patterns as I grow into AI-enabled product engineering. The status on each card distinguishes current learning from professional experience."
              eyebrow="AI + modern engineering"
              id="ai-title"
              title="Beyond Traditional Software Engineering"
            />
            <AiEngineeringCards />
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="philosophy-title" className="section">
            <SectionHeading
              description="Principles I aim to bring to the way I design, build, and evolve software."
              eyebrow="Engineering philosophy"
              id="philosophy-title"
              title="Make the complex feel considered."
            />
            <div className="principle-grid">
              {engineeringPrinciples.map((principle, index) => (
                <article className="principle-card" key={principle.title}>
                  <span className="principle-number">0{index + 1}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="contact-title" className="section">
            <div className="cta-panel">
              <div>
                <p className="section-kicker">Have a good problem to solve?</p>
                <h2 id="contact-title">Let&apos;s build something meaningful.</h2>
                <p>Open to conversations about product engineering and collaboration.</p>
              </div>
              <Link
                className="button-primary"
                data-analytics-event="cta_click"
                data-analytics-label="contact"
                href="/contact"
              >
                Let&apos;s Connect <Mail aria-hidden="true" size={14} />
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
