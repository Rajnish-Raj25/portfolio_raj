import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/page-heading";
import { SiteLayout } from "@/components/site-layout";
import {
  getPublishedArticle,
  type PortfolioArticle,
} from "@/lib/portfolio-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const dynamic = "force-dynamic";

function formatPublishedDate(publishedAt: string): string {
  return new Date(publishedAt).toLocaleDateString("en", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}

function ArticleBody({ article }: { article: PortfolioArticle }) {
  const paragraphs = article.body
    ?.split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (!paragraphs?.length) {
    return <p className="article-body-paragraph">{article.excerpt}</p>;
  }

  return (
    <div className="article-body">
      {paragraphs.map((paragraph, index) => (
        <p className="article-body-paragraph" key={`${index}-${paragraph}`}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);

  return article
    ? createPageMetadata(article.title, article.excerpt, `/engineering/${slug}`)
    : {};
}

export default async function EngineeringArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <SiteLayout>
      <div className="site-shell">
        <PageHeading
          description={article.excerpt}
          eyebrow="Engineering article"
          title={article.title}
        />
        <div className="page-content article-page-content">
          <Link className="card-link" href="/engineering">
            <ArrowLeft aria-hidden="true" size={14} />
            All engineering notes
          </Link>
          <article className="article-detail">
            <div className="article-detail-meta">
              <time dateTime={article.publishedAt}>
                {formatPublishedDate(article.publishedAt)}
              </time>
              {article.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <ArticleBody article={article} />
          </article>
        </div>
      </div>
    </SiteLayout>
  );
}
