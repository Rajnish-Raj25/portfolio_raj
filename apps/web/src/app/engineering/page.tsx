import Link from "next/link";
import { ContentSourceNotice } from "@/components/content-source-notice";
import { PageHeading } from "@/components/page-heading";
import { Reveal } from "@/components/reveal";
import { SiteLayout } from "@/components/site-layout";
import { engineeringTopics } from "@/lib/portfolio-data";
import { getPublishedArticles } from "@/lib/portfolio-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "Engineering",
  "Engineering interests and topics Rajnish Raj is exploring.",
  "/engineering",
);

export const dynamic = "force-dynamic";

export default async function EngineeringPage() {
  const { articles, usedFallback } = await getPublishedArticles();

  return (
    <SiteLayout>
      <div className="site-shell">
        <PageHeading
          description="I’m developing a deeper understanding of the systems and practices behind reliable products. This page will grow as I publish notes."
          eyebrow="Engineering interests"
          title="Questions I’m exploring as an engineer."
        />
        <div className="page-content">
          <ContentSourceNotice usedFallback={usedFallback} />
          <Reveal>
            {articles.length > 0 ? (
              <section aria-labelledby="published-articles-title" className="section">
                <p className="section-kicker">Published writing</p>
                <h2 className="detail-section-title" id="published-articles-title">
                  Engineering notes
                </h2>
                <div className="article-grid">
                  {articles.map((article) => (
                    <article className="article-card" key={article.slug}>
                      <time dateTime={article.publishedAt}>
                        {new Date(article.publishedAt).toLocaleDateString(
                          "en",
                          { dateStyle: "long", timeZone: "UTC" },
                        )}
                      </time>
                      <h3>
                        <Link href={`/engineering/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h3>
                      <p>{article.excerpt}</p>
                      <div className="tag-list">
                        {article.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        className="card-link"
                        href={`/engineering/${article.slug}`}
                      >
                        Read article <span aria-hidden="true">→</span>
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
            <section aria-labelledby="engineering-topics-title" className="section">
              <p className="section-kicker">Learning & exploration</p>
              <h2 className="detail-section-title" id="engineering-topics-title">
                Topics I&apos;m exploring
              </h2>
              <div className="article-grid">
                {engineeringTopics.map((topic) => (
                  <article className="article-card" key={topic.title}>
                    <span>{topic.status}</span>
                    <h2>{topic.title}</h2>
                    <p>{topic.description}</p>
                  </article>
                ))}
              </div>
            </section>
            {articles.length === 0 && !usedFallback ? (
              <p className="project-notice">
                No published articles yet. Drafts stay private; set an
                article&apos;s status to &quot;published&quot; in Admin to show it
                here.
              </p>
            ) : null}
          </Reveal>
        </div>
      </div>
    </SiteLayout>
  );
}
