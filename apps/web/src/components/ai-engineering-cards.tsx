import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { aiEngineeringShowcase } from "@/lib/portfolio-data";

export function AiEngineeringCards() {
  return (
    <div className="ai-card-grid">
      {aiEngineeringShowcase.map((card, index) => (
        <details className="ai-card" key={card.title}>
          <summary>
            <span className="ai-card-number">0{index + 1}</span>
            <span className="ai-card-title">{card.title}</span>
            <ChevronDown aria-hidden="true" className="ai-card-chevron" size={17} />
          </summary>
          <div className="ai-card-content">
            <span className="ai-status">{card.status}</span>
            <p>{card.concept}</p>
            <div className="ai-card-label">Relevant technologies</div>
            <div className="tag-list">
              {card.technologies.map((technology) => (
                <span className="tag" key={technology}>
                  {technology}
                </span>
              ))}
            </div>
            <div className="ai-use-case">
              <span className="ai-card-label">Example use case</span>
              <p>{card.useCase}</p>
            </div>
            <div className="ai-related">
              <span className="ai-card-label">Related work</span>
              <p>{card.relatedProject}</p>
              {"href" in card ? (
                <Link className="card-link" href={card.href}>
                  View TaskFlow status <ArrowUpRight aria-hidden="true" size={13} />
                </Link>
              ) : null}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
