import { AnimatedHero } from "@/components/animated-hero";
import { AboutBento } from "@/components/about-bento";
import { GalleryTicker } from "@/components/gallery-ticker";
import { ProjectCarousel } from "@/components/project-carousel";
import { AiProjectsSection } from "@/components/ai-projects-section";

export default function Home() {
  return <div className="figma-home">
    <AnimatedHero/>

    <ProjectCarousel/>

    <AiProjectsSection/>

    <AboutBento/>

    <GalleryTicker/>
  </div>;
}
