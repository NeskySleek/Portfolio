"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "./theme-provider";
import { SoundToggle } from "./sound-toggle";

const choices = [
  { name: "light", label: "Light", color: "#fff" },
  { name: "dark", label: "Dark", color: "#151513" },
  { name: "warm", label: "Warm", color: "#f1d8bb" },
  { name: "electric", label: "Coastal", color: "#dce8e5" },
  { name: "midnight", label: "Midnight", color: "#071c24" },
  { name: "moss", label: "Moss", color: "#dce3c4" },
  { name: "rose", label: "Rose", color: "#3a1420" },
  { name: "ice", label: "Ice", color: "#dceaf0" },
] as const;

export function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [mobileOpen]);

  const active = (destination: "home" | "playground" | "about") => {
    if (destination === "home") return pathname === "/";
    if (destination === "playground") return pathname === "/playground";
    return pathname === "/about";
  };

  const mobileLinks = [
    ["Download CV", "/resume/newman-ogbo-resume.pdf"],
    ["About Me", "/about"],
  ] as const;

  return <header className="site-header">
    <button className="mobile-menu-toggle" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" data-cuelume-toggle onClick={() => setMobileOpen(value => !value)}>
      {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
    </button>
    <Link href="/" className="site-wordmark" aria-current={active("home") ? "page" : undefined}>Newman</Link>
    <div className="header-actions">
    <nav aria-label="Primary navigation">
      <a href="/resume/newman-ogbo-resume.pdf" target="_blank" rel="noreferrer" data-cuelume-hover="tick" data-cuelume-release>Download CV <Download /></a>
      <Link href="/about" data-cuelume-hover="tick" data-cuelume-release="page" className={active("about") ? "active" : undefined} aria-current={active("about") ? "page" : undefined}>About Me</Link>
    </nav>

    <div className="theme-menu" ref={wrap}>
      <button className="f-theme" aria-haspopup="listbox" aria-expanded={open} data-cuelume-toggle onClick={() => setOpen(!open)}>
        <i style={{ background: choices.find(choice => choice.name === theme)?.color }} />
        {choices.find(choice => choice.name === theme)?.label}
        <ChevronDown />
      </button>
      {open && <div className="theme-options" role="listbox" aria-label="Choose a color theme">
        {choices.map(choice => <button role="option" aria-selected={theme === choice.name} data-cuelume-hover="tick" data-cuelume-toggle key={choice.name} onClick={() => { setTheme(choice.name); setOpen(false); }}>
          <i style={{ background: choice.color }} />{choice.label}<span>{theme === choice.name ? "✓" : ""}</span>
        </button>)}
      </div>}
    </div>
    <SoundToggle />
    </div>
    <AnimatePresence>
      {mobileOpen && <motion.div id="mobile-navigation" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .28 }}>
        <motion.nav aria-label="Mobile navigation" initial="closed" animate="open" exit="closed" variants={{ open: { transition: { staggerChildren: reduced ? 0 : .07, delayChildren: reduced ? 0 : .1 } }, closed: { transition: { staggerChildren: reduced ? 0 : .035, staggerDirection: -1 } } }}>
          {mobileLinks.map(([label, href]) => <motion.div key={label} variants={{ closed: { opacity: 0, y: reduced ? 0 : 24 }, open: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : .5, ease: [.16, 1, .3, 1] } } }}>
            {href.endsWith(".pdf") ? <a href={href} target="_blank" rel="noreferrer" data-cuelume-release onClick={() => setMobileOpen(false)}>{label}<Download aria-hidden="true" /></a> : <Link href={href} data-cuelume-release="page" onClick={() => setMobileOpen(false)}>{label}</Link>}
          </motion.div>)}
        </motion.nav>
        <div className="mobile-sound-setting"><SoundToggle/><span>Interaction sound</span></div>
      </motion.div>}
    </AnimatePresence>
  </header>;
}
