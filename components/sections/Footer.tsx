import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" href="#home">
          <span className="brand-mark">{portfolio.identity.initials}</span>
          <span>
            <strong>{portfolio.identity.name}</strong>
            <small>{portfolio.footer.copyright}</small>
          </span>
        </Link>
        <a className="back-to-top" href="#home">
          {portfolio.footer.backToTop}
          <ArrowUp aria-hidden="true" size={16} />
        </a>
        <a className="footer-email" href={`mailto:${portfolio.identity.email}`}>
          {portfolio.identity.email}
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>
        <span className="footer-year">
          {portfolio.footer.copyrightMark} {portfolio.footer.year}
        </span>
      </div>
    </footer>
  );
}
