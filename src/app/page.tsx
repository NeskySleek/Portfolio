import { ArrowDownToLine } from "lucide-react";
import { AnimatedHero } from "@/components/animated-hero";
import { GalleryTicker } from "@/components/gallery-ticker";
import { ProjectCarousel } from "@/components/project-carousel";

export default function Home() {
  return <div className="figma-home">
    <AnimatedHero/>

    <ProjectCarousel/>

    <section className="f-about" id="about"><div className="f-about-copy"><h2>About Me</h2><p>I’m Newman Ogbo, a <strong>Product &amp; Visual Designer</strong> with a strong interest in how ideas evolve into usable, meaningful digital products. My journey into design began not with aesthetics, but with curiosity about how people interact with systems, how technology shapes behavior, and how thoughtful structure can simplify complex problems.</p><p>Early on, I became drawn to observing everyday challenges around access, connection, and usability. This curiosity gradually led me to design, where I found a discipline that allowed me to combine problem-solving, visual communication, and systems thinking into practical outcomes.</p><div className="f-about-actions"><a href="/about">Find Out More</a><a href="mailto:newman.ogbo.s@gmail.com?subject=CV request"><ArrowDownToLine/> Download Full CV</a></div></div><div className="f-experience"><h2>Work Experience</h2>{[["2025 - Present","Product Designer","Meetro"],["2024 - Present","Product & Visual Designer","Lipaworld"],["2023 - 2024","UI Designer","Privala"],["2022 - 2023","UI Designer","Caretaker"]].map(row=><div key={row[2]}><time>{row[0]}</time><strong>{row[1]}</strong><span>{row[2]}</span></div>)}</div></section>

    <GalleryTicker/>
  </div>;
}
