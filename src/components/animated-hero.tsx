"use client";

import Image from "next/image";
import { CalendarDays, Instagram, Linkedin, Mail, X } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const portraits = ["/figma/portrait-side-1.png", "/figma/portrait-side-2.png", "/figma/portrait-main.png"];
const heroText = "I’m Newman Ogbo, a Product & Visual Designer I design web and mobile experiences, build scalable design systems, and work closely with products from early concepts to launch.";

export function AnimatedHero() {
  const [front, setFront] = useState(2);
  const reduced = useReducedMotion();
  const sectionRef=useRef<HTMLElement>(null);
  const visible=useInView(sectionRef,{once:false,amount:.28});
  const totalLetters=heroText.replaceAll(" ","").length;
  let letterIndex = 0;
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setFront((current) => (current + 1) % portraits.length), 2400);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return <section className="f-hero" ref={sectionRef}>
    <div className="portrait-stack" aria-label="Portraits of Newman Ogbo">
      {portraits.map((src, index) => {
        const relative = (index - front + portraits.length) % portraits.length;
        const x = relative === 0 ? 0 : relative === 1 ? 55 : -55;
        const rotate = relative === 0 ? 0 : relative === 1 ? 15 : -15;
        return <motion.div key={src} className="portrait-card" animate={{ x, rotate, scale: relative === 0 ? 1.05 : .94, zIndex: relative === 0 ? 3 : relative === 1 ? 2 : 1, opacity: relative === 0 ? 1 : .86 }} transition={{ type: "spring", stiffness: 110, damping: 18 }} onClick={() => setFront(index)}><Image src={src} alt="Newman Ogbo" width={148} height={148}/></motion.div>;
      })}
    </div>
    <h1 aria-label={heroText}>
      <span className="tele-line" aria-hidden="true">{heroText.split(" ").map((word, wordIndex) => <span className="tele-word" key={`${word}-${wordIndex}`}>{word.split("").map((letter, characterIndex) => {const order=letterIndex++;return <motion.i key={`${letter}-${characterIndex}`} initial={false} animate={{ color: reduced||visible?"var(--figma-text)":"var(--figma-soft)" }} transition={{ duration: .18, delay: reduced ? 0 : (visible ? 0.12 + order * 0.012 : (totalLetters - order) * 0.0025), ease: [0.16, 1, 0.3, 1] }}>{letter}</motion.i>})}</span>)}</span>
    </h1>
    <div className="f-actions"><a href="mailto:newman.ogbo.s@gmail.com" className="f-pill"><Mail/> Get in Touch</a><a href="mailto:newman.ogbo.s@gmail.com?subject=Schedule a call" className="f-pill dark"><CalendarDays/> Schedule a Call</a><div className="f-socials"><Instagram/><X/><Linkedin/></div></div>
  </section>;
}
