"use client";

import { Braces, CircleCheck, Layers3, ScanLine } from "lucide-react";
import { useId, useState, type KeyboardEvent } from "react";

import { editorTabs as tabs } from "@/data/portfolio";

const tabIcons = { profile: Braces, systems: Layers3, scan: ScanLine };

export function HeroVisual() {
  const [selected, setSelected] = useState(0);
  const id = useId();

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const positions: Record<string, number> = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in positions)) return;
    event.preventDefault();
    const next = positions[event.key];
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div className="hero-visual">
      <div className="editor">
        <div className="editor-top">
          <span className="editor-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>portfolio / src</span>
          <Braces size={16} aria-hidden="true" />
        </div>
        <div
          className="editor-tabs"
          role="tablist"
          aria-label="Portfolio code samples"
        >
          {tabs.map(({ name, icon }, index) => {
            const Icon = tabIcons[icon];
            return (
              <button
                type="button"
                key={name}
                role="tab"
                id={`${id}-tab-${index}`}
                aria-controls={`${id}-panel-${index}`}
                aria-selected={selected === index}
                tabIndex={selected === index ? 0 : -1}
                onKeyDown={(event) => move(event, index)}
                onClick={() => setSelected(index)}
              >
                <Icon size={13} />
                {name}
              </button>
            );
          })}
        </div>
        {tabs.map((tab, index) => (
          <div
            role="tabpanel"
            key={tab.name}
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            hidden={index !== selected}
          >
            <pre className="editor-code">
              <code>
                {tab.lines.map(([key, value], line) => (
                  <span className="code-line" key={key}>
                    <span className="line-no" aria-hidden="true">
                      {line + 1}
                    </span>
                    <span>
                      <span className="code-key">{key}</span>
                      <span className={value.includes('"') ? "code-value" : ""}>
                        {value}
                      </span>
                    </span>
                  </span>
                ))}
              </code>
            </pre>
          </div>
        ))}
        <div className="editor-bottom">
          <span>
            <CircleCheck size={13} /> TypeScript
          </span>
          <span>UTF-8</span>
        </div>
      </div>
    </div>
  );
}
