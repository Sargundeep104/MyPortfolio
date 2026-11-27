import { Navigation } from "@/components/navigation";
import {
  About,
  Achievements,
  Contact,
  Experience,
  FeaturedProjects,
  Footer,
  Hero,
  Skills,
} from "@/components/sections";
import { profile } from "@/data/portfolio";
import { contactConfig } from "@/lib/contact-config";
import { siteUrl } from "@/lib/site";

export default function HomePage() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl().href,
    sameAs: [profile.linkedin],
    worksFor: { "@type": "Organization", name: profile.company },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Chandigarh University" },
  };

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Navigation />
      <main id="content" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <FeaturedProjects />
        <Achievements />
        <Contact siteKey={contactConfig()?.siteKey} />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
