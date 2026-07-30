import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import Image from "next/image";
import { ProjectCarousel } from "@/components/project-carousel";
import { CaseMediaPreview } from "@/components/case-media-preview";
import { AppStoreLink } from "@/components/app-store-link";

export function generateStaticParams(){return [...projects.map(({slug})=>({slug})),{slug:"ledgerly"},{slug:"open-circles"}];}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const p=getProject((await params).slug);return {title:p?.title ?? "Project",description:p?.summary};}
export default async function CaseStudy({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(slug==="open-circles")permanentRedirect("/work/lipaworld-webapp");if(slug==="ledgerly")permanentRedirect("/work/lipaworld-mobile");const project=getProject(slug);if(!project)notFound();const index=projects.indexOf(project);const details=project.caseStudy;return <article className="case-study">
  <Link href="/work" className="back-link"><ArrowLeft size={16}/> All work</Link><header className="case-hero"><p className="eyebrow">Case study / {project.year}</p><h1>{project.title}</h1>{project.storeLinks&&<AppStoreLink {...project.storeLinks}/>}<p>{project.summary}</p><div className="case-facts"><div><span>Role</span>{project.role}</div><div><span>Timeline</span>{project.timeline}</div><div><span>Outcome</span>{project.impact}</div></div></header>{details?<div className="case-cover"><Image src={details.images[0].src} alt={details.images[0].alt} width={1758} height={1080} priority sizes="94vw"/></div>:<ProjectVisual index={index} color={project.color} title={project.title}/>}
  <div className="case-body"><aside aria-label="Case study sections"><a href="#context"><span>01</span> Context</a><a href="#problem"><span>02</span> The problem</a><a href="#exploration"><span>03</span> Exploration</a><a href="#decisions"><span>04</span> Decisions</a><a href="#reflection"><span>05</span> Reflection</a></aside><div>
    {details&&<Reveal className="case-overview"><p className="eyebrow">Overview</p><div><span>Scope</span><strong>{details.scope}</strong></div><div><span>Tools</span><strong>{details.tools}</strong></div><div><span>Platform</span><strong>{details.platform}</strong></div></Reveal>}
    <section id="context" className="case-anchor"><Reveal className="case-section"><p className="eyebrow">01 / Context & motivation</p><h2>{details?.contextTitle ?? <>Utility first,<br/>finance second.</>}</h2><p>{details?.contextBody ?? "Lipaworld began as a way to simplify sending value across African countries. Early insights showed that users cared less about how the technology worked and more about what it enabled: paying bills, buying essentials, supporting others, and accessing services reliably. That shifted the product toward a marketplace-first experience."}</p></Reveal></section>
    <section id="problem" className="case-anchor"><Reveal className="case-section"><p className="eyebrow">02 / The real problem</p><h2>{details?.problemTitle ?? <>Complexity stood<br/>in the way.</>}</h2><p>{project.problem}</p><blockquote>{project.insight}</blockquote>{details&&<ul className="case-goals">{details.goals.map(goal=><li key={goal}>{goal}</li>)}</ul>}</Reveal></section>
    {details&&<section id="exploration" className="case-anchor"><Reveal className="case-section"><p className="eyebrow">03 / Design thinking & exploration</p><h2>{details.explorationTitle ?? <>Clarity beats<br/>flexibility.</>}</h2><p>{details.exploration}</p></Reveal></section>}
    <Reveal className="metric-block"><strong>{project.metric}</strong><p>{project.impact}</p></Reveal>
    <section id="decisions" className="case-anchor"><Reveal className="case-section"><p className="eyebrow">04 / Key product decisions</p><h2>{details?.decisionsTitle ?? <>A marketplace built<br/>around outcomes.</>}</h2><p>{project.solution}</p>{details?.images.some(image=>image.appScreenshot)&&<><h3 className="case-media-heading">Appstore Screenshots</h3><CaseMediaPreview items={details.images.filter(image=>image.appScreenshot)}/><h3 className="case-media-heading">Product Flow Screens</h3></>}{details&&<CaseMediaPreview items={details.images.filter(image=>image.featured)}/>}</Reveal></section>
    <section id="reflection" className="case-anchor"><Reveal className="case-section"><p className="eyebrow">05 / Outcome & reflection</p><h2>{details?.reflectionTitle ?? <>What stayed<br/>with me.</>}</h2><p>{project.learnings}</p></Reveal></section>
  </div></div>
  <ProjectCarousel currentSlug={project.slug} variant="related"/>
  </article>}
