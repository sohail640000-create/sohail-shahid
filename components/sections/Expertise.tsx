import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Expertise() {
  return (
    <section className="section expertise-section" id="expertise">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.expertise.eyebrow}
            title={portfolio.expertise.title}
            description={portfolio.expertise.description}
            index={portfolio.expertise.index}
          />
        </Reveal>
        <div className="expertise-grid">
          {portfolio.expertise.skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Reveal
                className="expertise-card"
                delay={Math.min(index % 3, 2) * 70}
                key={skill.title}
              >
                <div className="expertise-card-top">
                  <span className="expertise-icon">
                    <Icon aria-hidden="true" size={20} strokeWidth={1.6} />
                  </span>
                  <ArrowUpRight aria-hidden="true" size={16} />
                </div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </Reveal>
            );
          })}
        </div>
        <div className="tools-row">
          <span className="tools-label">{portfolio.expertise.toolsLabel}</span>
          <div className="tool-list">
            {portfolio.expertise.tools.map((tool) => (
              <span className="tool-chip" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
