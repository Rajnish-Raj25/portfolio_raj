import "reflect-metadata";
import { AppDataSource } from "./data-source";
import { Experience } from "./entities/experience.entity";
import { Profile } from "./entities/profile.entity";
import { Project } from "./entities/project.entity";
import { Skill } from "./entities/skill.entity";
import {
  initialExperiences,
  initialProfile,
  initialProjects,
  initialSkills,
} from "./seed-data";

async function seedPortfolio(): Promise<void> {
  await AppDataSource.initialize();

  try {
    await AppDataSource.transaction(async (manager) => {
      const profileRepository = manager.getRepository(Profile);
      const skillRepository = manager.getRepository(Skill);
      const projectRepository = manager.getRepository(Project);
      const experienceRepository = manager.getRepository(Experience);

      const existingProfile = await profileRepository.findOneBy({
        email: initialProfile.email,
      });
      const profile = Object.assign(existingProfile ?? new Profile(), initialProfile);
      await profileRepository.save(profile);

      const skillsByName = new Map<string, Skill>();
      for (const [index, skillData] of initialSkills.entries()) {
        const existingSkill = await skillRepository.findOne({
          where: { profile: { id: profile.id }, name: skillData.name },
        });
        const skill = Object.assign(existingSkill ?? new Skill(), {
          profile,
          name: skillData.name,
          category: skillData.category,
          sortOrder: index,
        });
        skillsByName.set(skill.name, await skillRepository.save(skill));
      }

      const projectsBySlug = new Map<string, Project>();
      for (const projectData of initialProjects) {
        const existingProject = await projectRepository.findOneBy({
          slug: projectData.slug,
        });
        const project = Object.assign(existingProject ?? new Project(), {
          profile,
          slug: projectData.slug,
          name: projectData.name,
          category: projectData.category,
          shortDescription: projectData.shortDescription,
          overview: projectData.overview,
          problemStatement: projectData.problemStatement,
          solution: projectData.solution,
          technicalChallenges: [...projectData.technicalChallenges],
          engineeringDecisions: [...projectData.engineeringDecisions],
          screenshots: [],
          githubUrl: null,
          demoUrl: null,
          status: projectData.status,
          sortOrder: projectData.sortOrder,
          skills: projectData.stack.map((name) => {
            const skill = skillsByName.get(name);
            if (!skill) {
              throw new Error(`Seed skill "${name}" was not found.`);
            }
            return skill;
          }),
        });
        projectsBySlug.set(project.slug, await projectRepository.save(project));
      }

      for (const experienceData of initialExperiences) {
        const existingExperience = await experienceRepository.findOneBy({
          slug: experienceData.slug,
        });
        const project = projectsBySlug.get(experienceData.projectSlug);
        if (!project) {
          throw new Error(
            `Seed project "${experienceData.projectSlug}" was not found.`,
          );
        }

        const experience = Object.assign(
          existingExperience ?? new Experience(),
          {
            profile,
            project,
            slug: experienceData.slug,
            company: experienceData.company,
            role: experienceData.role,
            location: experienceData.location,
            projectName: experienceData.projectName,
            startDate: experienceData.startDate,
            endDate: experienceData.endDate,
            summary: experienceData.summary,
            highlights: [...experienceData.highlights],
            sortOrder: experienceData.sortOrder,
            skills: experienceData.stack.map((name) => {
              const skill = skillsByName.get(name);
              if (!skill) {
                throw new Error(`Seed skill "${name}" was not found.`);
              }
              return skill;
            }),
          },
        );
        await experienceRepository.save(experience);
      }
    });

    console.info("Portfolio profile, skills, projects, and experience seeded.");
  } finally {
    await AppDataSource.destroy();
  }
}

void seedPortfolio().catch((error: unknown) => {
  console.error("Portfolio seed failed.", error);
  process.exitCode = 1;
});
