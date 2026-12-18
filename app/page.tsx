import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Results } from "@/components/sections/Results";
import { Stats } from "@/components/sections/Stats";
import { portfolio } from "@/data/portfolio";

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.identity.name,
    jobTitle: portfolio.identity.role,
    email: portfolio.identity.email,
    telephone: portfolio.identity.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Faisalabad",
      addressCountry: "PK",
    },
    knowsAbout: portfolio.expertise.skills.map((skill) => skill.title),
    alumniOf: {
      "@type": "EducationalOrganization",
      name: portfolio.education.institution,
    },
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        {portfolio.accessibility.skipToContent}
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Stats />
        <About />
        <Expertise />
        <Experience />
        <Results />
        <Education />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
