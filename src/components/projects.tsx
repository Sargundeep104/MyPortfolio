"use client";

import { ChevronDown, GitBranch, Layers3, ScanLine } from "lucide-react";
import { useState } from "react";
import { categories, projects } from "@/data/portfolio";
import { Reveal } from "./reveal";

const projectIcons = {
  "qa-scanner": ScanLine,
  "enterprise-reporting": Layers3,
  openquote: GitBranch,
};

export function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="project-list">
        {projects.map((project) => {
          const Icon =
            projectIcons[project.id as keyof typeof projectIcons] ?? Layers3;
          const visible =
            filter === "All" || project.categories.includes(filter);
          return (
            <div key={project.id} hidden={!visible}>
              <Reveal>
                <article className="project-card panel">
                  <div className="project-intro">
                    <div className="project-meta">
                      <span className="tile-icon">
                        <Icon size={21} />
                      </span>
                      <span>{project.timeline}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul
                      className="tags"
                      aria-label={
                        project.stack.length
                          ? "Technologies"
                          : "Project categories"
                      }
                    >
                      {(project.stack.length
                        ? project.stack
                        : project.categories
                      ).map((term) => (
                        <li key={term}>{term}</li>
                      ))}
                    </ul>
                  </div>
                  <details className="project-details">
                    <summary>
                      Read case study <ChevronDown size={17} />
                    </summary>
                    <div className="case-study">
                      <dl className="case-grid">
                        <div>
                          <dt>Business problem</dt>
                          <dd>{project.problem}</dd>
                        </div>
                        <div>
                          <dt>Solution</dt>
                          <dd>{project.solution}</dd>
                        </div>
                        <div>
                          <dt>Technical challenge</dt>
                          <dd>{project.challenge}</dd>
                        </div>
                        <div>
                          <dt>Impact</dt>
                          <dd>{project.impact}</dd>
                        </div>
                      </dl>
                      <h4>My contributions</h4>
                      <ul className="bullets">
                        {project.contributions.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      {project.flow && (
                        <figure className="workflow">
                          <figcaption>
                            Conceptual{" "}
                            {project.id === "qa-scanner"
                              ? "workflow"
                              : "data flow"}
                          </figcaption>
                          <ol>
                            {project.flow.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        </figure>
                      )}
                    </div>
                  </details>
                </article>
              </Reveal>
            </div>
          );
        })}
      </div>
    </>
  );
}
