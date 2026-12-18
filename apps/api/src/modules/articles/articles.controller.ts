import { Controller, Get, Param } from "@nestjs/common";
import { ArticlesService } from "./articles.service";

@Controller("articles")
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Get()
  getArticles() {
    return this.articlesService.getPublishedArticles();
  }

  @Get(":slug")
  getArticle(@Param("slug") slug: string) {
    return this.articlesService.getPublishedArticle(slug);
  }
}
