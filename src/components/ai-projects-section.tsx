"use client";

import { useState } from "react";
import { ArrowUpRight, GalleryHorizontal, Github, List } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { aiProjects } from "@/data/ai-projects";

const ease = [0.16, 1, 0.3, 1] as const;

export function AiProjectsSection() {
  const reducedMotion = useReducedMotion();
  const [layout, setLayout] = useState<"list" | "carousel">("list");

  return (
    <section className="ai-projects scroll-section" aria-labelledby="ai-projects-title">
      <motion.div
        className="ai-projects-intro"
        initial={reducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.45 }}
        transition={{ duration: reducedMotion ? 0 : 0.7, ease }}
      >
        <p className="ai-projects-kicker">AI Projects</p>
        <h2 id="ai-projects-title">Selected work built with AI.</h2>
        <p>
          Selected products where I use AI as a collaborator across product thinking,
          prototyping, and implementation.
        </p>
        <a
          className="ai-github-link"
          href="https://github.com/NeskySleek"
          target="_blank"
          rel="noreferrer"
          aria-label="View all of Newman Ogbo's projects on GitHub"
        >
          <Github aria-hidden="true" />
          View all on GitHub
          <ArrowUpRight aria-hidden="true" />
        </a>
        <div className="ai-layout-toggle" role="group" aria-label="AI project layout">
          <button
            type="button"
            aria-label="Show AI projects as a list"
            title="List view"
            aria-pressed={layout === "list"}
            onClick={() => setLayout("list")}
          >
            <List aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Show AI projects as a carousel"
            title="Carousel view"
            aria-pressed={layout === "carousel"}
            onClick={() => setLayout("carousel")}
          >
            <GalleryHorizontal aria-hidden="true" />
          </button>
        </div>
      </motion.div>

      <div className={`ai-project-list is-${layout}`}>
        {aiProjects.map((project, index) => (
          <motion.a
            className="ai-project-card"
            href={project.repositoryUrl}
            target="_blank"
            rel="noreferrer"
            key={project.title}
            initial={reducedMotion ? false : { opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: reducedMotion ? 0 : 0.72, delay: reducedMotion ? 0 : index * 0.1, ease }}
            aria-label={`Open ${project.title} on GitHub`}
          >
            <div className="ai-project-card-top">
              <span>{project.number}</span>
              <span className="ai-project-status"><i aria-hidden="true" />{project.status}</span>
              <ArrowUpRight aria-hidden="true" />
            </div>
            <div className="ai-project-card-copy">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <ul aria-label={`${project.title} technology and disciplines`}>
              {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
