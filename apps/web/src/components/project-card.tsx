import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { PortfolioProject } from "@/lib/portfolio-content";

export function ProjectCard({
  project,
  total,
}: {
  project: PortfolioProject;
  total: number;
}) {
  return (
    <Link className="project-card" href={`/projects/${project.slug}`}>
      <div className="project-card-top">
        <span className="project-index">
          {project.number} / {String(total).padStart(2, "0")}
        </span>
        <span>{"status" in project ? project.status : project.category}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.shortDescription}</p>
      <div aria-label="Technology stack" className="tag-list">
        {project.stack.slice(0, 4).map((technology) => (
          <span className="tag" key={technology}>
            {technology}
          </span>
        ))}
        {project.stack.length > 4 ? (
          <span className="tag">+{project.stack.length - 4}</span>
        ) : null}
      </div>
      <span className="card-link">
        View case study <ArrowUpRight aria-hidden="true" size={14} />
      </span>
    </Link>
  );
}
