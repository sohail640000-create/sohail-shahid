import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function Hero() {
  const illustration = portfolio.hero.illustration;

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            {portfolio.hero.eyebrow}
          </p>
          <h1 id="hero-title">
            {portfolio.hero.headline}
            <span className="hero-title-line">{portfolio.hero.title}</span>
          </h1>
          <p className="hero-specialties">{portfolio.hero.specialties}</p>
          <p className="hero-summary">{portfolio.hero.summary}</p>
          <div className="hero-actions">
            <Link className="button button-accent" href="#results">
              {portfolio.hero.primaryCta}
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link className="button button-outline" href="#contact">
              {portfolio.hero.secondaryCta}
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="hero-meta">
            <span className="location-tag">
              <MapPin aria-hidden="true" size={15} />
              {portfolio.identity.location}
            </span>
            <span className="availability">
              <span className="availability-dot" />
              {portfolio.identity.availability}
            </span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-topline">
            <span>{illustration.upperLeft}</span>
            <span>{illustration.upperRight}</span>
          </div>
          <div className="hero-orbit orbit-outer" />
          <div className="hero-orbit orbit-inner" />
          <div className="hero-crosshair crosshair-one" />
          <div className="hero-crosshair crosshair-two" />
          <div className="hero-art-center">
            <span className="hero-art-monogram">{portfolio.identity.initials}</span>
            <span className="hero-art-center-label">{illustration.center}</span>
          </div>
          <div className="hero-coordinate coordinate-one">{illustration.flow}</div>
          <div className="hero-coordinate coordinate-two">{illustration.reliability}</div>
          <div className="hero-vertical-label">{illustration.vertical}</div>
          <div className="hero-art-bottomline">
            <span>{illustration.lowerLeft}</span>
            <span>{illustration.lowerRight}</span>
          </div>
        </div>
      </div>
      <Link className="scroll-cue" href="#impact">
        <span>{portfolio.hero.scrollLabel}</span>
        <ArrowDown aria-hidden="true" size={15} />
      </Link>
    </section>
  );
}
