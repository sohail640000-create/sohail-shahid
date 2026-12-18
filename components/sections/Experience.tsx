"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const [activeTab, setActiveTab] = useState(0);
  const activeExperience = portfolio.experience.tabs[activeTab];
  const ActiveIcon = activeExperience.icon;

  return (
    <section className="section experience-section" id="experience">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.experience.eyebrow}
            title={portfolio.experience.title}
            index={portfolio.experience.index}
          />
        </Reveal>
        <Reveal className="experience-card">
          <div className="experience-summary">
            <div className="experience-timeline">
              <span className="timeline-dot" />
              <span className="timeline-line" />
            </div>
            <div className="experience-overview">
              <div className="experience-meta">
                <span>{portfolio.experience.duration}</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </div>
              <h3>{portfolio.experience.employer}</h3>
              <p className="experience-role">{portfolio.experience.role}</p>
              <p className="experience-location">
                {portfolio.experience.location}
              </p>
              <p className="experience-intro">{portfolio.experience.intro}</p>
            </div>
          </div>
          <div className="experience-details">
            <div
              className="experience-tabs"
              role="tablist"
              aria-label={portfolio.experience.tabsLabel}
            >
              {portfolio.experience.tabs.map((tab, index) => {
                const Icon = tab.icon;
                return (
                  <button
                    className={`experience-tab${activeTab === index ? " is-active" : ""}`}
                    id={`tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === index}
                    aria-controls="experience-panel"
                    key={tab.id}
                    onClick={() => setActiveTab(index)}
                  >
                    <Icon aria-hidden="true" size={17} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div
              className="experience-panel"
              id="experience-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeExperience.id}`}
            >
              <div className="panel-heading">
                <span className="panel-icon">
                  <ActiveIcon aria-hidden="true" size={18} />
                </span>
                <span>{activeExperience.label}</span>
              </div>
              <ul className="experience-bullets">
                {activeExperience.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
