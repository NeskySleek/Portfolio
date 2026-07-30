"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CaseStudyImage } from "@/data/projects";

function Media({ item, preview = false }: { item: CaseStudyImage; preview?: boolean }) {
  if (item.mediaType === "video") {
    return (
      <video
        src={item.src}
        aria-label={item.alt}
        autoPlay
        muted={!preview}
        loop={!preview}
        playsInline
        controls={preview}
        preload={preview ? "auto" : "metadata"}
      />
    );
  }

  return (
    <Image
      src={item.src}
      alt={item.alt}
      width={item.appScreenshot ? 214 : 1758}
      height={item.appScreenshot ? 465 : 1080}
      sizes={
        item.appScreenshot
          ? preview
            ? "(max-width: 800px) 84vw, 380px"
            : "(max-width: 800px) 78vw, 300px"
          : preview
            ? "94vw"
            : "(max-width: 800px) 100vw, 808px"
      }
      unoptimized={item.src.endsWith(".gif")}
    />
  );
}

export function CaseMediaPreview({ items }: { items: CaseStudyImage[] }) {
  const [active, setActive] = useState<CaseStudyImage | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isAppScreenshots = items.length > 0 && items.every((item) => item.appScreenshot);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  const scrollToSlide = (index: number) => {
    const rail = railRef.current;
    const slide = rail?.querySelectorAll<HTMLElement>("figure")[index];
    if (!rail || !slide) return;

    rail.scrollTo({
      left: slide.offsetLeft - (rail.clientWidth - slide.clientWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    setActiveIndex(index);
  };

  const updateActiveSlide = () => {
    const rail = railRef.current;
    if (!rail) return;

    const railCenter = rail.scrollLeft + rail.clientWidth / 2;
    const slides = Array.from(rail.querySelectorAll<HTMLElement>("figure"));
    const closest = slides.reduce(
      (current, slide, index) => {
        const distance = Math.abs(slide.offsetLeft + slide.clientWidth / 2 - railCenter);
        return distance < current.distance ? { index, distance } : current;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    );
    setActiveIndex(closest.index);
  };

  const mediaItems = items.map((item) => (
    <figure key={item.src}>
      <motion.button
        type="button"
        className="case-screen-trigger"
        onClick={() => setActive(item)}
        whileHover={reduceMotion ? undefined : { y: -4 }}
        whileTap={reduceMotion ? undefined : { scale: 0.995 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        aria-label={`Preview ${item.caption}`}
      >
        <span className="case-screen-media"><Media item={item} /></span>
        <span className="case-preview-cue"><Maximize2 aria-hidden="true" /> Preview</span>
      </motion.button>
      <figcaption>
        <strong>{item.caption}</strong>
        {item.description && <em>{item.description}</em>}
      </figcaption>
    </figure>
  ));

  return (
    <>
      {isAppScreenshots ? (
        <section className="case-app-carousel" aria-label="Lipaworld mobile app screens">
          <div className="case-app-carousel-toolbar">
            <span>{String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
            <div>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous app screen"
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === items.length - 1}
                aria-label="Next app screen"
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
          <div
            ref={railRef}
            className="case-screen-list is-app-screenshots"
            onScroll={updateActiveSlide}
          >
            {mediaItems}
          </div>
        </section>
      ) : (
        <div className="case-screen-list">
          {mediaItems}
        </div>
      )}

      <AnimatePresence>
        {active && (
          <motion.div
            className="case-media-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${active.caption} preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
            onMouseDown={(event) => {
              if (event.currentTarget === event.target) setActive(null);
            }}
          >
            <motion.div
              className={`case-media-modal-panel${active.appScreenshot ? " is-app-screenshot" : ""}`}
              initial={reduceMotion ? undefined : { opacity: 0, y: 22, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            >
              <button type="button" className="case-media-close" onClick={() => setActive(null)} aria-label="Close preview">
                <X aria-hidden="true" />
              </button>
              <div className={`case-media-modal-content${active.appScreenshot ? " is-app-screenshot" : ""}`}>
                <Media item={active} preview />
              </div>
              <p>{active.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
