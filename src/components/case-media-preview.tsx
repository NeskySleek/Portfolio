"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { useEffect, useState } from "react";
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
      width={1758}
      height={1080}
      sizes={preview ? "94vw" : "(max-width: 800px) 100vw, 808px"}
      unoptimized={item.src.endsWith(".gif")}
    />
  );
}

export function CaseMediaPreview({ items }: { items: CaseStudyImage[] }) {
  const [active, setActive] = useState<CaseStudyImage | null>(null);
  const reduceMotion = useReducedMotion();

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

  return (
    <>
      <div className="case-screen-list">
        {items.map((item) => (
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
        ))}
      </div>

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
              className="case-media-modal-panel"
              initial={reduceMotion ? undefined : { opacity: 0, y: 22, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            >
              <button type="button" className="case-media-close" onClick={() => setActive(null)} aria-label="Close preview">
                <X aria-hidden="true" />
              </button>
              <div className="case-media-modal-content"><Media item={active} preview /></div>
              <p>{active.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
