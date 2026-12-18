"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const sections = portfolio.navigation.links
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveHash(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link
          className="brand"
          href="#home"
          aria-label={`${portfolio.identity.name} — ${portfolio.navigation.homeLabel}`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">{portfolio.identity.initials}</span>
          <span className="brand-name">{portfolio.identity.name}</span>
        </Link>
        <nav
          className={`nav-links${menuOpen ? " is-open" : ""}`}
          aria-label={portfolio.navigation.ariaLabel}
        >
          {portfolio.navigation.links.map((link) => (
            <Link
              className={activeHash === link.href ? "active" : ""}
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <a
            className="button button-small button-dark nav-download"
            href={portfolio.identity.cvPath}
            download
            title={portfolio.navigation.downloadNote}
          >
            {portfolio.navigation.download}
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <button
            className="icon-button mobile-menu"
            type="button"
            aria-label={portfolio.navigation.menuLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X aria-hidden="true" size={21} />
            ) : (
              <Menu aria-hidden="true" size={21} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
