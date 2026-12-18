import { ArrowUpRight, Check } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.about.eyebrow}
            title={portfolio.about.title}
            index={portfolio.about.index}
          />
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-copy">
            {portfolio.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="about-callout">
              <span>{portfolio.about.calloutLabel}</span>
              <p>{portfolio.about.callout}</p>
              <ArrowUpRight aria-hidden="true" size={17} />
            </div>
          </Reveal>
          <Reveal className="about-principles" delay={100}>
            <span className="eyebrow">{portfolio.about.sideLabel}</span>
            <ul>
              {portfolio.about.principles.map((principle) => (
                <li key={principle}>
                  <span className="principle-check">
                    <Check aria-hidden="true" size={15} />
                  </span>
                  {principle}
                </li>
              ))}
            </ul>
            <div className="principle-mark" aria-hidden="true">
              <span>IE</span>
              <span>+</span>
              <span>M</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
