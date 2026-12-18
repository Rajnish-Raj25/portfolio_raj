import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { IsNull, Not, Repository } from "typeorm";
import { Article, ArticleStatus } from "../../database/entities";
import { ProfileService } from "../profile/profile.service";

@Injectable()
export class ArticlesService {
  constructor(
    @InjectRepository(Article)
    private readonly articles: Repository<Article>,
    private readonly profileService: ProfileService,
  ) {}

  async getPublishedArticles() {
    const profileId = await this.profileService.getProfileId();
    const articles = await this.articles.find({
      where: {
        author: { id: profileId },
        status: ArticleStatus.PUBLISHED,
        publishedAt: Not(IsNull()),
      },
      order: { publishedAt: "DESC", title: "ASC" },
    });

    return articles.map((article) => this.toPublicArticle(article));
  }

  async getPublishedArticle(slug: string) {
    const profileId = await this.profileService.getProfileId();
    const article = await this.articles.findOne({
      where: {
        author: { id: profileId },
        slug,
        status: ArticleStatus.PUBLISHED,
        publishedAt: Not(IsNull()),
      },
    });

    if (!article) {
      throw new NotFoundException("Article not found.");
    }

    return this.toPublicArticle(article);
  }

  private toPublicArticle(article: Article) {
    return {
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      body: article.body,
      tags: article.tags,
      publishedAt: article.publishedAt,
    };
  }
}
