import { AnimatedHero } from "@/components/animated-hero";
import { AnimatedAboutCopy } from "@/components/animated-about-copy";
import { GalleryTicker } from "@/components/gallery-ticker";
import { ProjectCarousel } from "@/components/project-carousel";
import { WorkExperience } from "@/components/work-experience";

export default function Home() {
  return <div className="figma-home">
    <AnimatedHero/>

    <ProjectCarousel/>

    <section className="f-about" id="about"><AnimatedAboutCopy/><WorkExperience/></section>

    <GalleryTicker/>
  </div>;
}
