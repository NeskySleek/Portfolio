import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";
export const metadata = { title: "Selected Work" };
export default function WorkPage(){return <section className="page-shell"><div className="page-intro"><p className="eyebrow">Work / Selected 2024—26</p><h1>Problems worth<br/><em>solving well.</em></h1><p>Product strategy, systems thinking, and interaction craft across communities, finance, and health.</p></div><div className="projects-list">{projects.map((project,index)=><ProjectCard key={project.slug} project={project} index={index}/>)}</div></section>}
