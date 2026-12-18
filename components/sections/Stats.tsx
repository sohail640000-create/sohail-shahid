"use client";

import { useEffect, useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";

function AnimatedValue({
  stat,
}: {
  stat: (typeof portfolio.stats.items)[number];
}) {
  const [value, setValue] = useState(Number(stat.end));
  const valueRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const element = valueRef.current;
    const target = Number(stat.end);
    const initial = Number(stat.start ?? 0);
    if (!element || !Number.isFinite(target) || !Number.isFinite(initial)) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const startTime = performance.now();
        const duration = 1100;
        const updateValue = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          setValue(Math.round(initial + (target - initial) * eased));
          if (progress < 1) frameRef.current = requestAnimationFrame(updateValue);
        };
        frameRef.current = requestAnimationFrame(updateValue);
        observer.unobserve(element);
      },
      { threshold: 0.6 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [stat.end, stat.start]);

  const displayedValue =
    stat.id === "experience" ? stat.end : String(value);

  return (
    <span className="stat-value" aria-hidden="true">
      {stat.start ? (
        <>
          {stat.start}
          <span className="stat-arrow">→</span>
        </>
      ) : null}
      <span ref={valueRef}>{displayedValue}</span>
      {stat.suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="stats-section" id="impact" aria-labelledby="stats-title">
      <div className="stats-heading">
        <p className="eyebrow">{portfolio.stats.eyebrow}</p>
        <h2 id="stats-title">{portfolio.stats.title}</h2>
      </div>
      <div className="stats-grid">
        {portfolio.stats.items.map((stat, index) => (
          <article className="stat-item" key={stat.id}>
            <AnimatedValue stat={stat} />
            <h3>{stat.label}</h3>
            <p>{stat.note}</p>
            <span className="stat-index">0{index + 1}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
