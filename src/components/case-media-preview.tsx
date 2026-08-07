"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Minus, Plus, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CaseStudyImage } from "@/data/projects";

function Media({ item, preview = false }: { item: CaseStudyImage; preview?: boolean }) {
  if (item.mediaType === "video") {
    return (
      <video
        src={item.src}
        aria-label={item.alt}
        autoPlay
        muted
        onVolumeChange={(event) => {
          event.currentTarget.muted = true;
          event.currentTarget.volume = 0;
        }}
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
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const railRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; x: number; y: number; originX: number; originY: number } | null>(null);
  const reduceMotion = useReducedMotion();
  const isAppScreenshots = items.length > 0 && items.every((item) => item.appScreenshot);

  const resetZoom = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const updateZoom = (nextZoom: number) => {
    const clampedZoom = Math.min(4, Math.max(1, nextZoom));
    setZoom(clampedZoom);
    if (clampedZoom === 1) setOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (!active) return;
    resetZoom();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
        return;
      }
      if (active.mediaType === "video") return;
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setZoom((current) => Math.min(4, current + 0.25));
      } else if (event.key === "-") {
        event.preventDefault();
        setZoom((current) => {
          const next = Math.max(1, current - 0.25);
          if (next === 1) setOffset({ x: 0, y: 0 });
          return next;
        });
      } else if (event.key === "0") {
        event.preventDefault();
        resetZoom();
      }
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
              <div
                className={`case-media-modal-content${active.appScreenshot ? " is-app-screenshot" : ""}${zoom > 1 ? " is-zoomed" : ""}`}
                onWheel={active.mediaType === "video" ? undefined : (event) => {
                  event.preventDefault();
                  updateZoom(zoom + (event.deltaY < 0 ? 0.25 : -0.25));
                }}
                onDoubleClick={active.mediaType === "video" ? undefined : () => {
                  if (zoom > 1) resetZoom();
                  else updateZoom(2);
                }}
                onPointerDown={active.mediaType === "video" || zoom === 1 ? undefined : (event) => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  dragRef.current = {
                    pointerId: event.pointerId,
                    x: event.clientX,
                    y: event.clientY,
                    originX: offset.x,
                    originY: offset.y,
                  };
                }}
                onPointerMove={active.mediaType === "video" ? undefined : (event) => {
                  const drag = dragRef.current;
                  if (!drag || drag.pointerId !== event.pointerId) return;
                  setOffset({
                    x: drag.originX + event.clientX - drag.x,
                    y: drag.originY + event.clientY - drag.y,
                  });
                }}
                onPointerUp={(event) => {
                  if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null;
                }}
                onPointerCancel={() => { dragRef.current = null; }}
              >
                {active.mediaType === "video" ? (
                  <Media item={active} preview />
                ) : (
                  <div
                    className="case-media-zoom-canvas"
                    style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})` }}
                  >
                    <Media item={active} preview />
                  </div>
                )}
              </div>
              {active.mediaType !== "video" && (
                <div className="case-media-zoom-controls" aria-label="Image zoom controls">
                  <button type="button" onClick={() => updateZoom(zoom - 0.25)} disabled={zoom === 1} aria-label="Zoom out">
                    <Minus aria-hidden="true" />
                  </button>
                  <output aria-live="polite">{Math.round(zoom * 100)}%</output>
                  <button type="button" onClick={() => updateZoom(zoom + 0.25)} disabled={zoom === 4} aria-label="Zoom in">
                    <Plus aria-hidden="true" />
                  </button>
                  <button type="button" onClick={resetZoom} disabled={zoom === 1} aria-label="Fit image to screen">
                    <RotateCcw aria-hidden="true" />
                  </button>
                </div>
              )}
              <p>{active.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
