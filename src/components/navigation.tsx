"use client";

import { ArrowUp, Download, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const sections = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Achievements",
  "Contact",
];
const themeKey = "portfolio-theme";

export function Navigation() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const syncTheme = () =>
      setTheme(
        document.documentElement.dataset.theme === "light" ? "light" : "dark",
      );
    const frame = requestAnimationFrame(syncTheme);
    window.addEventListener("storage", syncStoredTheme);
    function syncStoredTheme(event: StorageEvent) {
      if (event.key !== themeKey) return;
      document.documentElement.dataset.theme =
        event.newValue === "light" ? "light" : "dark";
      syncTheme();
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", syncStoredTheme);
    };
  }, []);

  useEffect(() => {
    const anchors = sections.map((section) =>
      document.getElementById(section.toLowerCase()),
    );
    const meter = document.getElementById("scroll-progress");
    let frame = 0;
    function update() {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        limit > 0 ? Math.min(1, Math.max(0, window.scrollY / limit)) : 0;
      if (meter) meter.style.transform = `scaleX(${progress})`;
      const marker = Math.min(window.innerHeight * 0.35, 240);
      const visible = anchors.findLast(
        (anchor) => anchor && anchor.getBoundingClientRect().top <= marker,
      );
      setActive(progress >= 0.995 ? "contact" : (visible?.id ?? "home"));
    }
    function queueUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    const observer = new ResizeObserver(queueUpdate);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
    };
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      // The theme still applies for the current visit.
    }
  }

  const [firstName, ...lastName] = profile.name.split(" ");
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-toggle")?.focus();
        }
      }}
    >
      <div className="wrap nav-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark">{profile.initials}</span>
          <span>
            {firstName}
            <span className="brand-last"> {lastName.join(" ")}</span>
          </span>
        </a>
        <nav
          id="site-nav"
          className={open ? "nav-links is-open" : "nav-links"}
          aria-label="Primary"
        >
          {sections.map((section) => {
            const id = section.toLowerCase();
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {section}
              </a>
            );
          })}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <Sun size={17} className="theme-sun" />
            <Moon size={17} className="theme-moon" />
          </button>
          <a
            className="button button-small nav-resume"
            href={profile.resume}
            download
            aria-label="Download Resume"
          >
            <Download size={15} /> <span>Resume</span>
          </a>
          <button
            id="menu-toggle"
            className="icon-button menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <div
        id="scroll-progress"
        className="scroll-progress"
        aria-hidden="true"
      />
    </header>
  );
}

export function BackToTop() {
  return (
    <a className="icon-button" href="#home" aria-label="Back to top">
      <ArrowUp size={18} />
    </a>
  );
}
