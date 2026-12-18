import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ResultVisual({
  item,
}: {
  item: (typeof portfolio.results.items)[number];
}) {
  if (item.visual === "layout") {
    return (
      <div className="visual-layout" aria-hidden="true">
        <span className="layout-node">{portfolio.results.chart.layoutStages[0]}</span>
        <span className="layout-connector" />
        <span className="layout-node">{portfolio.results.chart.layoutStages[1]}</span>
        <span className="layout-connector" />
        <span className="layout-node">{portfolio.results.chart.layoutStages[2]}</span>
      </div>
    );
  }

  const before = item.before;
  const after = item.after ?? before;
  const chartLabel =
    item.visual === "efficiency"
      ? portfolio.results.chart.efficiency
      : item.visual === "uptime"
        ? portfolio.results.chart.uptime
        : portfolio.results.chart.delivery;
  return (
    <div className="visual-bars" aria-hidden="true">
      <div className="visual-bars-label">
        <span>{chartLabel}</span>
        <span>
          {before !== undefined ? `${before}% → ` : ""}
          {after}%
        </span>
      </div>
      {before !== undefined ? (
        <div className="bar-track">
          <span className="bar-fill bar-before" style={{ width: `${before}%` }} />
        </div>
      ) : null}
      <div className="bar-track">
        <span className="bar-fill bar-after" style={{ width: `${after ?? 0}%` }} />
      </div>
      <div className="bar-scale">
        <span>{portfolio.results.chart.start}</span>
        <span>{portfolio.results.chart.end}</span>
      </div>
    </div>
  );
}

export function Results() {
  return (
    <section className="section results-section" id="results">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.results.eyebrow}
            title={portfolio.results.title}
            description={portfolio.results.description}
            index={portfolio.results.index}
          />
        </Reveal>
        <div className="results-grid">
          {portfolio.results.items.map((item, index) => (
            <Reveal
              className={`result-card result-card-${item.visual}`}
              delay={(index % 2) * 90}
              key={item.number}
            >
              <div className="result-card-head">
                <span className="result-number">{item.number}</span>
                <span className="result-category">{item.category}</span>
                <ArrowUpRight aria-hidden="true" size={17} />
              </div>
              <div className="result-visual">
                <ResultVisual item={item} />
              </div>
              <h3>{item.title}</h3>
              <dl className="result-detail">
                <div>
                  <dt>{portfolio.results.detailLabels.challenge}</dt>
                  <dd>{item.challenge}</dd>
                </div>
                <div>
                  <dt>{portfolio.results.detailLabels.action}</dt>
                  <dd>{item.action}</dd>
                </div>
              </dl>
              <div className="result-outcome">
                <span>{portfolio.results.detailLabels.result}</span>
                <strong>{item.result}</strong>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
