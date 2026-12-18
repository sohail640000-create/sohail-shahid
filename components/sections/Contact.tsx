import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { formatPhoneForLink } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";

export function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow={portfolio.contact.eyebrow}
            title={portfolio.contact.title}
            description={portfolio.contact.description}
            index={portfolio.contact.index}
          />
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-details">
            <a className="contact-detail" href={`mailto:${portfolio.identity.email}`}>
              <span className="contact-icon">
                <Mail aria-hidden="true" size={18} />
              </span>
              <span>
                <small>{portfolio.contact.emailLabel}</small>
                <strong>{portfolio.identity.email}</strong>
              </span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a
              className="contact-detail"
              href={formatPhoneForLink(portfolio.identity.phone)}
            >
              <span className="contact-icon">
                <Phone aria-hidden="true" size={18} />
              </span>
              <span>
                <small>{portfolio.contact.phoneLabel}</small>
                <strong>{portfolio.identity.phoneDisplay}</strong>
              </span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <div className="contact-detail">
              <span className="contact-icon">
                <MapPin aria-hidden="true" size={18} />
              </span>
              <span>
                <small>{portfolio.contact.locationLabel}</small>
                <strong>{portfolio.identity.location}</strong>
              </span>
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
