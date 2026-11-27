import {
  BriefcaseBusiness,
  ChevronDown,
  Download,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  achievements,
  education,
  experience,
  profile,
  skills,
  stats,
} from "@/data/portfolio";
import { BackToTop } from "./navigation";
import { ContactForm, CopyEmail } from "./contact";
import { HeroVisual } from "./hero-visual";
import { icons } from "./icons";
import { Projects } from "./projects";
import { Reveal } from "./reveal";

export function ResumeLink({ primary = false }: { primary?: boolean }) {
  return (
    <a
      className={primary ? "button button-primary" : "button button-secondary"}
      href={profile.resume}
      download
    >
      <Download size={17} /> Download Resume
    </a>
  );
}

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="section-heading">
          {label && <p className="eyebrow">{label}</p>}
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Hero() {
  const nameParts = profile.name.split(" ");
  const lastName = nameParts.pop();
  return (
    <section className="home" id="home" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="status">
              <span /> Open to engineering opportunities
            </p>
            <h1 id="hero-title">
              {nameParts.join(" ")} <span>{lastName}</span>
            </h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-specialties">
              {profile.leadershipRole} <span /> {profile.specialty}
            </p>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions">
              <ResumeLink primary />
              <a className="button button-secondary" href="#projects">
                Explore my work
              </a>
            </div>
            <div className="hero-socials">
              <a href={profile.linkedin} aria-label="LinkedIn">
                <Linkedin size={18} /> LinkedIn
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={18} /> Email
              </a>
              <span>
                <MapPin size={17} /> {profile.location}
              </span>
            </div>
          </div>
          <HeroVisual />
        </div>
        <div className="highlights" aria-label="Professional highlights">
          {stats.map(({ value, label, icon }, index) => {
            const Icon = icons[icon];
            return (
              <Reveal className="stat" key={label} delay={index * 0.035}>
                <Icon size={18} aria-hidden="true" />
                <strong>{value}</strong>
                <span>{label}</span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" label="About" title="How I work">
      <div className="about-grid">
        <Reveal className="about-copy">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <Reveal className="about-card panel">
          <span className="tile-icon">
            <BriefcaseBusiness size={20} />
          </span>
          <dl>
            <div>
              <dt>Current role</dt>
              <dd>{profile.leadershipRole}</dd>
            </div>
            <div>
              <dt>Company</dt>
              <dd>{profile.company}</dd>
            </div>
            <div>
              <dt>Preferred locations</dt>
              <dd>{profile.opportunities}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" label="Career" title="Professional experience">
      <p className="section-intro">{profile.company}</p>
      <div className="timeline">
        {experience.map((entry) => (
          <Reveal
            className={
              entry.current ? "timeline-entry current" : "timeline-entry"
            }
            key={entry.role}
          >
            <details
              className="panel timeline-card"
              open={entry.current || undefined}
            >
              <summary>
                <div>
                  <h3>{entry.role}</h3>
                  <p>{entry.dates}</p>
                </div>
                <ChevronDown size={19} />
              </summary>
              <ul className="bullets">
                {entry.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" label="Toolbox" title="Technical skills">
      <div className="skills-grid">
        {skills.map(({ title, icon, terms }) => {
          const Icon = icons[icon];
          return (
            <Reveal key={title} className="skill-card panel">
              <span className="tile-icon">
                <Icon size={20} />
              </span>
              <h3>{title}</h3>
              <ul className="tags">
                {terms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function FeaturedProjects() {
  return (
    <Section id="projects" label="Selected work" title="Featured projects">
      <Projects />
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements and recognition">
      <div className="awards-grid">
        {achievements.map(({ title, date, icon }) => {
          const Icon = icons[icon];
          return (
            <Reveal key={title} className="award panel">
              <span className="tile-icon">
                <Icon size={22} />
              </span>
              <h3>{title}</h3>
              <p>{date}</p>
            </Reveal>
          );
        })}
      </div>
      <div className="education panel">
        <span className="tile-icon">
          <GraduationCap size={23} />
        </span>
        <div>
          <h3>{education.school}</h3>
          <p>{education.degree}</p>
        </div>
        <p className="education-meta">
          {education.dates} <span>·</span> CGPA {education.cgpa}
        </p>
      </div>
    </Section>
  );
}

export function Contact({ siteKey }: { siteKey?: string }) {
  return (
    <Section id="contact" title="Let’s get in touch">
      <div className="contact-grid">
        <div className="contact-info">
          <p>I’m open to full-stack, backend, and AI engineering roles.</p>
          <div className="contact-line">
            <Mail size={19} />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail />
          </div>
          <div className="contact-line">
            <Linkedin size={19} />
            <a href={profile.linkedin}>Connect on LinkedIn</a>
          </div>
          <div className="contact-line">
            <MapPin size={19} />
            <span>{profile.opportunities}</span>
          </div>
          <ResumeLink />
        </div>
        <ContactForm siteKey={siteKey} />
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <strong>{profile.name}</strong>
          <p>{profile.title}</p>
        </div>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="footer-links">
          <a
            className="icon-button"
            href={profile.linkedin}
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            className="icon-button"
            href={`mailto:${profile.email}`}
            aria-label="Email"
          >
            <Mail size={17} />
          </a>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
