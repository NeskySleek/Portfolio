"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "./theme-provider";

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
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const active = (destination: "home" | "playground" | "about") => {
    if (destination === "home") return pathname === "/";
    if (destination === "playground") return pathname === "/playground";
    return pathname === "/about";
  };

  return <header className="site-header">
    <Link href="/" className="site-wordmark" aria-current={active("home") ? "page" : undefined}>Newman</Link>
    <div className="header-actions">
    <nav aria-label="Primary navigation">
      <Link href="/playground" className={active("playground") ? "active" : undefined} aria-current={active("playground") ? "page" : undefined}>Design Playground</Link>
      <Link href="/#projects">My Projects</Link>
      <a href="mailto:newman.ogbo.s@gmail.com?subject=CV request">Download CV <Download /></a>
      <Link href="/about" className={active("about") ? "active" : undefined} aria-current={active("about") ? "page" : undefined}>About Me</Link>
    </nav>

    <div className="theme-menu" ref={wrap}>
      <button className="f-theme" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
        <i style={{ background: choices.find(choice => choice.name === theme)?.color }} />
        {choices.find(choice => choice.name === theme)?.label}
        <ChevronDown />
      </button>
      {open && <div className="theme-options" role="listbox" aria-label="Choose a color theme">
        {choices.map(choice => <button role="option" aria-selected={theme === choice.name} key={choice.name} onClick={() => { setTheme(choice.name); setOpen(false); }}>
          <i style={{ background: choice.color }} />{choice.label}<span>{theme === choice.name ? "✓" : ""}</span>
        </button>)}
      </div>}
    </div>
    </div>
  </header>;
}
