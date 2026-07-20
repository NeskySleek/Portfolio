"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import type { CaseStudyImage } from "@/data/projects";

export function CaseImageCarousel({ images }: { images: CaseStudyImage[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const move = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("figure");
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
    rail.scrollBy({ left: direction * ((card?.offsetWidth ?? rail.clientWidth) + gap), behavior: "smooth" });
  };

  const syncActiveSlide = () => {
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>("figure");
    if (!rail || !card) return;
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
    setActive(Math.min(images.length - 1, Math.max(0, Math.round(rail.scrollLeft / (card.offsetWidth + gap)))));
  };

  return <div className="case-carousel">
    <div className="case-carousel-toolbar"><span>{String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span><div><button type="button" data-cuelume-release="page" onClick={()=>move(-1)} disabled={active===0} aria-label="Previous image"><ArrowLeft/></button><button type="button" data-cuelume-release="page" onClick={()=>move(1)} disabled={active===images.length-1} aria-label="Next image"><ArrowRight/></button></div></div>
    <div className="case-image-rail" ref={railRef} onScroll={syncActiveSlide}>{images.map(image=><figure key={image.src}>
      <div><Image src={image.src} alt={image.alt} width={1758} height={1080} sizes="(max-width: 800px) 88vw, 52vw" unoptimized={image.src.endsWith(".gif")}/></div>
      <figcaption>{image.caption}</figcaption>
    </figure>)}</div>
  </div>;
}
