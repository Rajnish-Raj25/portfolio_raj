import {
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Mail,
  MapPin,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ContentSourceNotice } from "@/components/content-source-notice";
import { PageHeading } from "@/components/page-heading";
import { SiteLayout } from "@/components/site-layout";
import { getPortfolioContent } from "@/lib/portfolio-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "Contact",
  "Contact Rajnish Raj about product engineering and collaboration.",
  "/contact",
);

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { profile, usedFallback } = await getPortfolioContent();

  return (
    <SiteLayout>
      <div className="site-shell">
        <PageHeading
          description="I’m happy to connect about product engineering, frontend-focused full-stack roles, or thoughtful collaboration."
          eyebrow="Contact"
          title="Have a project or opportunity in mind?"
        />
        <div className="page-content">
          <ContentSourceNotice usedFallback={usedFallback} />
          <div className="contact-grid">
            <section aria-labelledby="contact-form-title" className="contact-card">
              <h2 id="contact-form-title">Tell me what you have in mind.</h2>
              <p>
                Share a little context and I&apos;ll get back to you. You can also
                reach me directly by email.
              </p>
              <ContactForm email={profile.email} />
            </section>
            <aside className="contact-card">
              <h2>Find me elsewhere</h2>
              <p>
                I&apos;m based in Bengaluru and open to thoughtful conversations
                about product engineering and collaboration.
              </p>
              <div className="contact-methods">
                <a className="contact-method" href={`mailto:${profile.email}`}>
                  <Mail aria-hidden="true" size={16} />
                  <span>{profile.email}</span>
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
                <a
                  className="contact-method"
                  href={profile.linkedin}
                  rel="noreferrer"
                  target="_blank"
                >
                  <BriefcaseBusiness aria-hidden="true" size={16} />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
                <a
                  className="contact-method"
                  href={profile.github}
                  rel="noreferrer"
                  target="_blank"
                >
                  <CodeXml aria-hidden="true" size={16} />
                  <span>Find me on GitHub</span>
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              </div>
              <div className="contact-methods">
                <div className="contact-method">
                  <MapPin aria-hidden="true" size={16} />
                  <span>{profile.location}</span>
                </div>
                <a className="contact-method" download href={profile.resume}>
                  <ArrowUpRight aria-hidden="true" size={16} />
                  <span>Download my resume</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
