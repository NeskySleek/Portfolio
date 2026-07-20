"use client";

import { bind, setEnabled } from "cuelume";
import { useEffect } from "react";

export const SOUND_PREFERENCE_KEY = "portfolio-sound";

const interactiveSelector = [
  "a[href]",
  "button:not([disabled])",
  "[role='button']",
  "[role='link']",
  "summary",
  "input[type='checkbox']",
  "input[type='radio']",
  "select",
].join(",");

const hoverSurfaces = [
  [".about-bento-card", "bloom"],
  [".gallery-item", "whisper"],
  [".canvas-tile", "sparkle"],
  [".project-image", "bloom"],
  [".portrait-stack img", "whisper"],
] as const;

function setCue(element: HTMLElement, attribute: string, sound = "") {
  if (!element.hasAttribute(attribute)) element.setAttribute(attribute, sound);
}

function decorateInteractions(root: ParentNode) {
  const elements = [
    ...(root instanceof HTMLElement && root.matches(interactiveSelector) ? [root] : []),
    ...root.querySelectorAll<HTMLElement>(interactiveSelector),
  ];

  elements.forEach(element => {
    setCue(element, "data-cuelume-hover", "tick");

    const isToggle = element.matches("input,select,[role='switch'],[role='option']") || element.getAttribute("aria-haspopup") === "listbox";
    if (isToggle) {
      setCue(element, "data-cuelume-toggle", "toggle");
      return;
    }

    const link = element instanceof HTMLAnchorElement ? element : null;
    if (link) {
      const internal = link.origin === window.location.origin && !link.href.startsWith("mailto:") && !link.href.startsWith("tel:");
      setCue(link, "data-cuelume-release", internal ? "page" : "release");
      return;
    }

    setCue(element, "data-cuelume-press", "press");
    setCue(element, "data-cuelume-release", element.getAttribute("role") === "link" ? "page" : "release");
  });

  hoverSurfaces.forEach(([selector, sound]) => {
    if (root instanceof HTMLElement && root.matches(selector)) setCue(root, "data-cuelume-hover", sound);
    root.querySelectorAll<HTMLElement>(selector).forEach(element => setCue(element, "data-cuelume-hover", sound));
  });
}

export function InteractionSounds() {
  useEffect(() => {
    const enabled = localStorage.getItem(SOUND_PREFERENCE_KEY) !== "off";
    setEnabled(enabled);
    decorateInteractions(document);
    bind();

    const observer = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node instanceof HTMLElement) decorateInteractions(node);
      }));
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
