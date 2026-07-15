import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";
import { ProjectVisual } from "./project-visual";
import { Reveal } from "./reveal";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <Reveal className="project-card"><Link href={`/work/${project.slug}`}><ProjectVisual index={index} color={project.color} title={project.title}/><div className="project-info"><div><span className="project-number">{project.number}</span><p>{project.kicker}</p></div><div><h3>{project.title}</h3><p>{project.summary}</p></div><div className="project-impact"><span>{project.year}</span><strong>{project.impact}</strong><ArrowUpRight /></div></div></Link></Reveal>;
}
