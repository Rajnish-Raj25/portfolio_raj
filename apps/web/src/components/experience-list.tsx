import { Reveal } from "@/components/reveal";
import type { PortfolioExperience } from "@/lib/portfolio-content";

export function ExperienceList({
  experiences,
}: {
  experiences: PortfolioExperience[];
}) {
  return (
    <div className="experience-list">
      {experiences.map((experience, index) => (
        <Reveal
          className="experience-entry"
          delay={index * 0.08}
          key={experience.company}
        >
          <article className="experience-card">
            <div className="experience-date">{experience.period}</div>
            <div className="experience-main">
              <h3>{experience.role}</h3>
              <p className="experience-company">
                {experience.company} · {experience.location}
              </p>
              <p>{experience.summary}</p>
              <div className="tag-list">
                {experience.stack.map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
