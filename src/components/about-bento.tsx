"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Boxes, Component, FileText, Frame, LayoutGrid, PenTool } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const roles = [
  ["2025 – Present", "Product Designer", "Meetro", null, "A community-driven platform for discovering events and forming real-life connections."],
  ["2024 – Present", "Product & Visual Designer", "Lipaworld", "https://lipaworld.com", "A marketplace for accessing everyday services across African countries."],
  ["2023 – 2024", "UI Designer", "Rivala", null, "A platform connecting companies with affordable global talent."],
  ["2022 – 2023", "Product Designer", "Caretaker", null, "A property-management platform for managers and tenants."],
] as const;

const tools = [
  [Frame, "Figma"],
  [Component, "Framer"],
  [PenTool, "Illustrator"],
  [LayoutGrid, "Photoshop"],
  [Boxes, "Notion"],
  [Component, "Webflow"],
] as const;

type BentoCardName = "stack" | "summary" | "work" | "outside";

function CharacterReveal({ text, visible, reduced, active }: { text: string; visible: boolean; reduced: boolean | null; active: boolean }) {
  return <span aria-label={text} className="about-character-copy"><span aria-hidden="true">{text.split("").map((letter, index) => <motion.span key={`${letter}-${index}`} initial={reduced ? false : { color: "var(--figma-soft)" }} animate={{ color: reduced ? (active ? "var(--figma-text)" : "var(--figma-muted)") : visible ? (active ? "var(--figma-text)" : "var(--figma-muted)") : "var(--figma-soft)" }} transition={{ duration: reduced ? 0 : .22, delay: reduced || !visible ? 0 : index * .005, ease: [.16, 1, .3, 1] }}>{letter}</motion.span>)}</span></span>;
}

export function AboutBento({ variant = "home" }: { variant?: "home" | "sidebar" }) {
  const ref = useRef<HTMLElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref, { amount: 0.24, margin: "-6% 0px -10% 0px" });
  const [activeCard, setActiveCard] = useState<BentoCardName | null>(null);
  const [centeredTool, setCenteredTool] = useState("Figma");
  const [replay, setReplay] = useState<Record<BentoCardName, number>>({ stack: 0, summary: 0, work: 0, outside: 0 });
  const enterCard = (name: BentoCardName) => {
    setActiveCard(name);
    setReplay(value => ({ ...value, [name]: value[name] + 1 }));
  };
  const card = (index: number) => ({
    initial: reduced ? false : { opacity: 0, y: 32, scale: 0.97 },
    animate: visible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.985 },
    whileHover: reduced ? undefined : { y: -6, scale: 1.018, transition: { duration: .32, ease: [0.16, 1, 0.3, 1] as const } },
    transition: { duration: reduced ? 0 : 0.64, delay: reduced || !visible ? 0 : index * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  });

  useEffect(() => {
    if (!visible) return;
    const updateCenteredTool = () => {
      const ticker = tickerRef.current;
      if (!ticker) return;
      const center = ticker.getBoundingClientRect().left + ticker.clientWidth / 2;
      const items = [...ticker.querySelectorAll<HTMLElement>("[data-tool]")];
      const closest = items.reduce<HTMLElement | null>((best, item) => {
        if (!best) return item;
        const itemCenter = item.getBoundingClientRect().left + item.offsetWidth / 2;
        const bestCenter = best.getBoundingClientRect().left + best.offsetWidth / 2;
        return Math.abs(itemCenter - center) < Math.abs(bestCenter - center) ? item : best;
      }, null);
      if (closest?.dataset.tool) setCenteredTool(closest.dataset.tool);
    };
    updateCenteredTool();
    const timer = window.setInterval(updateCenteredTool, 120);
    return () => window.clearInterval(timer);
  }, [visible]);

  const stackCard = <motion.article key={`${variant}-stack`} className="about-bento-card about-stack" {...card(0)} onHoverStart={() => enterCard("stack")} onHoverEnd={() => setActiveCard(null)}>
      <h2>My stacks</h2>
      <div className="about-tool-ticker" aria-label="Design tools">
        <div className="about-tool-viewport" ref={tickerRef}>
          <div className="about-tool-list" key={`stack-${replay.stack}`}>{[...tools, ...tools].map(([Icon, label], index) => <span key={`${label}-${index}`} data-tool={label} aria-label={index < tools.length ? label : undefined} aria-hidden={index >= tools.length}><Icon aria-hidden="true" /><b>{label}</b></span>)}</div>
        </div>
        <span className="about-tool-current" aria-live="polite">{centeredTool}</span>
      </div>
    </motion.article>;

  const summaryCard = <motion.article key="home-summary" className="about-bento-card about-summary" {...card(1)} onHoverStart={() => enterCard("summary")} onHoverEnd={() => setActiveCard(null)}>
      <h2 id="about-bento-heading">About me</h2>
      <p><CharacterReveal key={`summary-${replay.summary}`} text="I’m Newman Ogbo, a Product & Visual Designer with a strong interest in how ideas evolve into usable, meaningful digital products. My journey into design began not with aesthetics, but with curiosity about how people interact with systems, how technology shapes behavior, and how thoughtful structure can simplify complex problems." visible={visible} reduced={reduced} active={activeCard === "summary"}/></p>
      <a href="/about"><FileText aria-hidden="true" /> Read more</a>
    </motion.article>;

  const workCard = <motion.article key={`${variant}-work`} className="about-bento-card about-work" {...card(2)} onHoverStart={() => enterCard("work")} onHoverEnd={() => setActiveCard(null)}>
      <h2>Work experience</h2>
      <div className="about-role-list">
        {roles.map(([period, role, company, href, description], index) => <motion.div key={`${company}-${replay.work}`} initial={reduced ? false : { opacity: 0, y: 16 }} animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ duration: reduced ? 0 : .42, delay: reduced || !visible ? 0 : index * .08, ease: [.16, 1, .3, 1] }}>
          <time>{period}</time><strong>{role}</strong><span className="company-popover-wrap">{href ? <a href={href} target="_blank" rel="noreferrer">{company}</a> : <button type="button">{company}</button>}<span className="company-popover" role="tooltip"><span><b>{company}</b><i className={href ? "is-live" : "is-offline"}>{href ? "Live" : "Not live"}</i></span><small>{description}</small></span></span>
        </motion.div>)}
      </div>
      <a href="/resume/newman-ogbo-resume.pdf" target="_blank" rel="noreferrer"><FileText aria-hidden="true" /> Download CV</a>
    </motion.article>;

  const outsideCard = <motion.article key={`${variant}-outside`} className="about-bento-card about-outside" {...card(3)} onHoverStart={() => enterCard("outside")} onHoverEnd={() => setActiveCard(null)}>
      <h2>Outside design</h2>
      <p><CharacterReveal key={`outside-${replay.outside}`} text="When I’m not designing, you’ll often find me enjoying quality time with friends, either at the basketball court, hitting the gym or in a gaming session. Building meaningful relationships with people is something I value." visible={visible} reduced={reduced} active={activeCard === "outside"}/></p>
    </motion.article>;

  if (variant === "sidebar") return <section className="about-bento-sidebar" ref={ref} aria-label="Experience, tools, and life outside design">{workCard}{stackCard}{outsideCard}</section>;

  return <section className="about-bento" id="about" ref={ref} aria-labelledby="about-bento-heading">{stackCard}{summaryCard}{workCard}{outsideCard}</section>;
}
