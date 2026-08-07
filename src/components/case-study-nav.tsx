"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "context", number: "01", label: "Context" },
  { id: "problem", number: "02", label: "The problem" },
  { id: "exploration", number: "03", label: "Exploration" },
  { id: "decisions", number: "04", label: "Decisions" },
  { id: "reflection", number: "05", label: "Reflection" },
] as const;

type SectionId = (typeof sections)[number]["id"];

export function CaseStudyNav() {
  const [activeSection, setActiveSection] = useState<SectionId>("context");

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.38;
      let nextSection: SectionId = "context";

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= marker) {
          nextSection = section.id;
        }
      }

      setActiveSection((current) => current === nextSection ? current : nextSection);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <aside aria-label="Case study sections">
      {sections.map((section) => {
        const isActive = activeSection === section.id;

        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={isActive ? "is-active" : undefined}
            aria-current={isActive ? "location" : undefined}
            onClick={() => setActiveSection(section.id)}
          >
            <span>{section.number}</span>
            {section.label}
          </a>
        );
      })}
    </aside>
  );
}
