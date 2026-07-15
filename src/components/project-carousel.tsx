"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, Link as LinkIcon } from "lucide-react";
import { useRef } from "react";

const work = [
  { image: "/figma/project-web.png", title: "Defining Lipaworld Marketplace Web App", slug: "open-circles" },
  { image: "/figma/project-mobile.png", title: "Building the Lipaworld Mobile App: Marketplace Wallet Integration", slug: "ledgerly" },
  { image: "/figma/project-web.png", title: "Scaling a Marketplace Across Web and Mobile", slug: "kinetic-care" }
];

export function ProjectCarousel(){
  const rail = useRef<HTMLDivElement>(null);
  const move = (direction: number) => rail.current?.scrollBy({ left: direction * Math.min(560, window.innerWidth * .8), behavior: "smooth" });
  return <section className="f-projects" id="projects">
    <div className="project-heading"><h2>My Projects</h2><div className="carousel-controls"><button onClick={()=>move(-1)} aria-label="Previous projects"><ArrowLeft/></button><button onClick={()=>move(1)} aria-label="Next projects"><ArrowRight/></button></div></div>
    <div className="f-project-rail" ref={rail}>{work.map((item,index)=><article key={item.title}><div className="project-image"><Image src={item.image} alt={item.title} width={508} height={306}/><span>0{index+1}</span></div><h3>{item.title}</h3><div><a href="#"><LinkIcon/> View live link</a><Link href={`/work/${item.slug}`}><FileText/> View case study</Link><time>2025</time></div></article>)}</div>
  </section>;
}
