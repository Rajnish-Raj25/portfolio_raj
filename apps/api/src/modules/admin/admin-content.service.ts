import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import {
  AdminUserRole,
  Article,
  ArticleStatus,
  ContactSubmission,
  ContactSubmissionStatus,
  Experience,
  Profile,
  Project,
  Skill,
} from "../../database/entities";
import {
  AdminProjectScreenshotDto,
  UpdateAdminProfileDto,
  UpdateContactSubmissionStatusDto,
  UpsertAdminArticleDto,
  UpsertAdminExperienceDto,
  UpsertAdminProjectDto,
  UpsertAdminSkillDto,
} from "./dto/admin-content.dto";
import { In, ObjectLiteral, QueryFailedError, Repository } from "typeorm";
import { ProfileService } from "../profile/profile.service";

function isUniqueViolation(error: unknown): boolean {
  if (!(error instanceof QueryFailedError)) {
    return false;
  }

  const driverError = error.driverError;
  return (
    typeof driverError === "object" &&
    driverError !== null &&
    "code" in driverError &&
    driverError.code === "23505"
  );
}

@Injectable()
export class AdminContentService {
  constructor(
    @InjectRepository(Profile)
    private readonly profiles: Repository<Profile>,
    @InjectRepository(Project)
    private readonly projects: Repository<Project>,
    @InjectRepository(Experience)
    private readonly experiences: Repository<Experience>,
    @InjectRepository(Skill)
    private readonly skills: Repository<Skill>,
    @InjectRepository(Article)
    private readonly articles: Repository<Article>,
    @InjectRepository(ContactSubmission)
    private readonly submissions: Repository<ContactSubmission>,
    private readonly profileService: ProfileService,
  ) {}

  async getProfile() {
    const profile = await this.getPortfolioProfile();
    return {
      id: profile.id,
      name: profile.name,
      title: profile.title,
      email: profile.email,
      phone: profile.phone,
      location: profile.location,
      summary: profile.summary,
      socialLinks: profile.socialLinks,
    };
  }

  async updateProfile(dto: UpdateAdminProfileDto) {
    const profile = await this.getPortfolioProfile();
    Object.assign(profile, {
      name: dto.name,
      title: dto.title,
      email: dto.email.toLowerCase(),
      phone: dto.phone?.trim() || null,
      location: dto.location,
      summary: dto.summary,
      socialLinks: {
        github: dto.socialLinks.github,
        linkedin: dto.socialLinks.linkedin,
      },
    });

    return this.saveUnique(this.profiles, profile, "A profile with that email already exists.");
  }

  async listContactSubmissions(limit: number) {
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new BadRequestException("Limit must be between 1 and 100.");
    }

    return this.submissions.find({
      select: {
        id: true,
        name: true,
        email: true,
        company: true,
        inquiryType: true,
        subject: true,
        message: true,
        status: true,
        createdAt: true,
      },
      order: { createdAt: "DESC" },
      take: limit,
    });
  }

  async updateContactSubmissionStatus(
    id: string,
    dto: UpdateContactSubmissionStatusDto,
  ) {
    const submission = await this.submissions.findOneBy({ id });
    if (!submission) {
      throw new NotFoundException("Contact submission not found.");
    }

    submission.status = dto.status;
    return this.submissions.save(submission);
  }

  async listProjects() {
    const profile = await this.getPortfolioProfile();
    const projects = await this.projects.find({
      where: { profile: { id: profile.id } },
      relations: { skills: true },
      order: { sortOrder: "ASC", createdAt: "DESC" },
    });

    return projects.map((project) => this.projectView(project));
  }

  async createProject(dto: UpsertAdminProjectDto) {
    const profile = await this.getPortfolioProfile();
    const skills = await this.resolveSkills(profile.id, dto.skillNames ?? []);
    const project = this.projects.create({
      profile,
      slug: dto.slug,
      name: dto.name,
      category: dto.category,
      shortDescription: dto.shortDescription,
      overview: dto.overview,
      problemStatement: dto.problemStatement,
      solution: dto.solution,
      technicalChallenges: dto.technicalChallenges ?? [],
      engineeringDecisions: dto.engineeringDecisions ?? [],
      screenshots: this.screenshots(dto.screenshots),
      githubUrl: dto.githubUrl || null,
      demoUrl: dto.demoUrl || null,
      status: dto.status,
      sortOrder: dto.sortOrder,
      skills,
    });

    return this.projectView(
      await this.saveUnique(
        this.projects,
        project,
        "A project with that slug already exists.",
      ),
    );
  }

  async updateProject(id: string, dto: UpsertAdminProjectDto) {
    const profile = await this.getPortfolioProfile();
    const project = await this.projects.findOne({
      where: { id, profile: { id: profile.id } },
      relations: { skills: true },
    });
    if (!project) {
      throw new NotFoundException("Project not found.");
    }

    Object.assign(project, {
      slug: dto.slug,
      name: dto.name,
      category: dto.category,
      shortDescription: dto.shortDescription,
      overview: dto.overview,
      problemStatement: dto.problemStatement,
      solution: dto.solution,
      technicalChallenges: dto.technicalChallenges ?? [],
      engineeringDecisions: dto.engineeringDecisions ?? [],
      screenshots: this.screenshots(dto.screenshots),
      githubUrl: dto.githubUrl || null,
      demoUrl: dto.demoUrl || null,
      status: dto.status,
      sortOrder: dto.sortOrder,
      skills: await this.resolveSkills(profile.id, dto.skillNames ?? []),
    });

    return this.projectView(
      await this.saveUnique(
        this.projects,
        project,
        "A project with that slug already exists.",
      ),
    );
  }

  async deleteProject(id: string) {
    const profile = await this.getPortfolioProfile();
    const project = await this.projects.findOneBy({
      id,
      profile: { id: profile.id },
    });
    if (!project) {
      throw new NotFoundException("Project not found.");
    }

    await this.projects.remove(project);
    return { deleted: true };
  }

  async listExperiences() {
    const profile = await this.getPortfolioProfile();
    const experiences = await this.experiences.find({
      where: { profile: { id: profile.id } },
      relations: { project: true, skills: true },
      order: { sortOrder: "ASC", startDate: "DESC" },
    });

    return experiences.map((experience) => this.experienceView(experience));
  }

  async createExperience(dto: UpsertAdminExperienceDto) {
    const profile = await this.getPortfolioProfile();
    const relations = await this.resolveExperienceRelations(profile.id, dto);
    const experience = this.experiences.create({
      profile,
      ...this.experienceValues(dto),
      project: relations.project,
      skills: relations.skills,
    });

    return this.experienceView(
      await this.saveUnique(
        this.experiences,
        experience,
        "An experience with that slug already exists.",
      ),
    );
  }

  async updateExperience(id: string, dto: UpsertAdminExperienceDto) {
    const profile = await this.getPortfolioProfile();
    const experience = await this.experiences.findOne({
      where: { id, profile: { id: profile.id } },
      relations: { project: true, skills: true },
    });
    if (!experience) {
      throw new NotFoundException("Experience not found.");
    }

    const relations = await this.resolveExperienceRelations(profile.id, dto);
    Object.assign(experience, {
      ...this.experienceValues(dto),
      project: relations.project,
      skills: relations.skills,
    });

    return this.experienceView(
      await this.saveUnique(
        this.experiences,
        experience,
        "An experience with that slug already exists.",
      ),
    );
  }

  async deleteExperience(id: string) {
    const profile = await this.getPortfolioProfile();
    const experience = await this.experiences.findOneBy({
      id,
      profile: { id: profile.id },
    });
    if (!experience) {
      throw new NotFoundException("Experience not found.");
    }

    await this.experiences.remove(experience);
    return { deleted: true };
  }

  async listSkills() {
    const profile = await this.getPortfolioProfile();
    const skills = await this.skills.find({
      where: { profile: { id: profile.id } },
      order: { sortOrder: "ASC", category: "ASC" },
    });

    return skills.map((skill) => this.skillView(skill));
  }

  async createSkill(dto: UpsertAdminSkillDto) {
    const profile = await this.getPortfolioProfile();
    const skill = this.skills.create({
      profile,
      name: dto.name,
      category: dto.category,
      sortOrder: dto.sortOrder,
    });
    return this.skillView(
      await this.saveUnique(
        this.skills,
        skill,
        "A skill with that name already exists.",
      ),
    );
  }

  async updateSkill(id: string, dto: UpsertAdminSkillDto) {
    const profile = await this.getPortfolioProfile();
    const skill = await this.skills.findOneBy({
      id,
      profile: { id: profile.id },
    });
    if (!skill) {
      throw new NotFoundException("Skill not found.");
    }

    Object.assign(skill, dto);
    return this.skillView(
      await this.saveUnique(
        this.skills,
        skill,
        "A skill with that name already exists.",
      ),
    );
  }

  async deleteSkill(id: string) {
    const profile = await this.getPortfolioProfile();
    const skill = await this.skills.findOneBy({
      id,
      profile: { id: profile.id },
    });
    if (!skill) {
      throw new NotFoundException("Skill not found.");
    }

    await this.skills.remove(skill);
    return { deleted: true };
  }

  async listArticles() {
    const profile = await this.getPortfolioProfile();
    const articles = await this.articles.find({
      where: { author: { id: profile.id } },
      order: { updatedAt: "DESC", title: "ASC" },
    });

    return articles.map((article) => this.articleView(article));
  }

  async createArticle(dto: UpsertAdminArticleDto) {
    const profile = await this.getPortfolioProfile();
    const article = this.articles.create({
      author: profile,
      ...this.articleValues(dto),
    });

    return this.articleView(
      await this.saveUnique(
        this.articles,
        article,
        "An article with that slug already exists.",
      ),
    );
  }

  async updateArticle(id: string, dto: UpsertAdminArticleDto) {
    const profile = await this.getPortfolioProfile();
    const article = await this.articles.findOneBy({
      id,
      author: { id: profile.id },
    });
    if (!article) {
      throw new NotFoundException("Article not found.");
    }

    Object.assign(article, this.articleValues(dto, article));
    return this.articleView(
      await this.saveUnique(
        this.articles,
        article,
        "An article with that slug already exists.",
      ),
    );
  }

  async deleteArticle(id: string) {
    const profile = await this.getPortfolioProfile();
    const article = await this.articles.findOneBy({
      id,
      author: { id: profile.id },
    });
    if (!article) {
      throw new NotFoundException("Article not found.");
    }

    await this.articles.remove(article);
    return { deleted: true };
  }

  private async getPortfolioProfile() {
    const profileId = await this.profileService.getProfileId();
    const profile = await this.profiles.findOneBy({ id: profileId });
    if (!profile) {
      throw new NotFoundException("Portfolio profile has not been configured.");
    }
    return profile;
  }

  private async resolveSkills(profileId: string, names: string[]) {
    if (names.length === 0) {
      return [];
    }

    const skills = await this.skills.find({
      where: { profile: { id: profileId }, name: In(names) },
    });
    if (skills.length !== names.length) {
      throw new BadRequestException(
        "One or more selected skills do not exist on this profile.",
      );
    }
    return skills;
  }

  private async resolveExperienceRelations(
    profileId: string,
    dto: UpsertAdminExperienceDto,
  ) {
    if (dto.endDate && dto.endDate < dto.startDate) {
      throw new BadRequestException("End date cannot be before start date.");
    }

    let project: Project | null = null;
    if (dto.projectSlug) {
      project = await this.projects.findOneBy({
        profile: { id: profileId },
        slug: dto.projectSlug,
      });
      if (!project) {
        throw new BadRequestException(
          "The selected project does not exist on this profile.",
        );
      }
    }

    return {
      project,
      skills: await this.resolveSkills(profileId, dto.skillNames ?? []),
    };
  }

  private experienceValues(dto: UpsertAdminExperienceDto) {
    return {
      slug: dto.slug,
      company: dto.company,
      role: dto.role,
      location: dto.location,
      projectName: dto.projectName,
      startDate: dto.startDate,
      endDate: dto.endDate || null,
      summary: dto.summary,
      highlights: dto.highlights,
      sortOrder: dto.sortOrder,
    };
  }

  private articleValues(dto: UpsertAdminArticleDto, existing?: Article) {
    const publishedAt =
      dto.status === ArticleStatus.PUBLISHED
        ? dto.publishedAt
          ? new Date(dto.publishedAt)
          : existing?.publishedAt ?? new Date()
        : dto.publishedAt
          ? new Date(dto.publishedAt)
          : existing?.publishedAt ?? null;

    return {
      slug: dto.slug,
      title: dto.title,
      excerpt: dto.excerpt,
      body: dto.body ?? null,
      tags: dto.tags,
      status: dto.status,
      publishedAt,
    };
  }

  private screenshots(
    screenshots: AdminProjectScreenshotDto[] | undefined,
  ): AdminProjectScreenshotDto[] {
    return screenshots?.map((screenshot) => ({ ...screenshot })) ?? [];
  }

  private projectView(project: Project) {
    return {
      id: project.id,
      slug: project.slug,
      name: project.name,
      category: project.category,
      shortDescription: project.shortDescription,
      overview: project.overview,
      problemStatement: project.problemStatement,
      solution: project.solution,
      technicalChallenges: project.technicalChallenges,
      engineeringDecisions: project.engineeringDecisions,
      screenshots: project.screenshots,
      githubUrl: project.githubUrl,
      demoUrl: project.demoUrl,
      status: project.status,
      sortOrder: project.sortOrder,
      skillNames: project.skills.map((skill) => skill.name),
    };
  }

  private experienceView(experience: Experience) {
    return {
      id: experience.id,
      slug: experience.slug,
      company: experience.company,
      role: experience.role,
      location: experience.location,
      projectSlug: experience.project?.slug ?? null,
      projectName: experience.projectName,
      startDate: experience.startDate,
      endDate: experience.endDate,
      summary: experience.summary,
      highlights: experience.highlights,
      sortOrder: experience.sortOrder,
      skillNames: experience.skills.map((skill) => skill.name),
    };
  }

  private skillView(skill: Skill) {
    return {
      id: skill.id,
      name: skill.name,
      category: skill.category,
      sortOrder: skill.sortOrder,
    };
  }

  private articleView(article: Article) {
    return {
      id: article.id,
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      body: article.body,
      tags: article.tags,
      status: article.status,
      publishedAt: article.publishedAt,
    };
  }

  private async saveUnique<T extends ObjectLiteral>(
    repository: Repository<T>,
    entity: T,
    message: string,
  ): Promise<T> {
    try {
      return await repository.save(entity);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException(message);
      }
      throw error;
    }
  }
}
