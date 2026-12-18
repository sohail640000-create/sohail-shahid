import { ArrowUpRight, GraduationCap, Languages, Lightbulb } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  const cards = [
    {
      label: portfolio.education.educationLabel,
      icon: GraduationCap,
      content: portfolio.education.degree,
      detail: portfolio.education.institution,
    },
    {
      label: portfolio.education.languagesLabel,
      icon: Languages,
      content: portfolio.education.languages.join("  ·  "),
      detail: "",
    },
    {
      label: portfolio.education.interestLabel,
      icon: Lightbulb,
      content: portfolio.education.interest,
      detail: "",
    },
  ];

  return (
    <section className="section education-section">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.education.eyebrow}
            title={portfolio.education.title}
            index={portfolio.education.index}
          />
        </Reveal>
        <div className="education-grid">
          {cards.map(({ label, icon: Icon, content, detail }, index) => (
            <Reveal className="education-card" delay={index * 70} key={label}>
              <div className="education-card-top">
                <span className="education-icon">
                  <Icon aria-hidden="true" size={19} strokeWidth={1.7} />
                </span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </div>
              <span className="education-label">{label}</span>
              <h3>{content}</h3>
              {detail ? <p>{detail}</p> : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
