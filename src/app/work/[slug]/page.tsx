import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";

export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const p=getProject((await params).slug);return {title:p?.title ?? "Project",description:p?.summary};}
export default async function CaseStudy({params}:{params:Promise<{slug:string}>}){const project=getProject((await params).slug);if(!project)notFound();const index=projects.indexOf(project);const next=projects[(index+1)%projects.length];return <article className="case-study">
  <Link href="/work" className="back-link"><ArrowLeft size={16}/> All work</Link><header className="case-hero"><p className="eyebrow">Case study / {project.year}</p><h1>{project.title}</h1><p>{project.summary}</p><div className="case-facts"><div><span>Role</span>{project.role}</div><div><span>Timeline</span>{project.timeline}</div><div><span>Outcome</span>{project.impact}</div></div></header><ProjectVisual index={index} color={project.color} title={project.title}/>
  <div className="case-body"><aside><span>01 / Context</span><span>02 / Insight</span><span>03 / Response</span><span>04 / Reflection</span></aside><div><Reveal className="case-section"><p className="eyebrow">01 / The problem</p><h2>A real friction,<br/>made visible.</h2><p>{project.problem}</p></Reveal><Reveal className="metric-block"><strong>{project.metric}</strong><p>{project.impact}<br/>after launch.</p></Reveal><Reveal className="case-section"><p className="eyebrow">02 / Key insight</p><h2>Listening changed<br/>the brief.</h2><blockquote>{project.insight}</blockquote></Reveal><Reveal className="case-section"><p className="eyebrow">03 / The response</p><h2>A system built<br/>around people.</h2><p>{project.solution}</p><div className="process-grid">{["Frame","Explore","Prototype","Refine"].map((x,i)=><div key={x}><span>0{i+1}</span><strong>{x}</strong></div>)}</div></Reveal><Reveal className="case-section"><p className="eyebrow">04 / Reflection</p><h2>What stayed<br/>with me.</h2><p>{project.learnings}</p></Reveal></div></div>
  <Link className="next-project" href={`/work/${next.slug}`}><span>Next case study</span><strong>{next.title}</strong><ArrowUpRight/></Link>
  </article>}
