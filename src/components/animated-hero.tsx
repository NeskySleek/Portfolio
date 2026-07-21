"use client";

import Image from "next/image";
import { CalendarDays, Instagram, Linkedin, Mail } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const portraits = ["/figma/portrait-side-1.png", "/figma/portrait-side-2.png", "/figma/portrait-main.png"];
const heroText = "I’m Newman Ogbo, a Product & Visual Designer I design web and mobile experiences, build scalable design systems, and work closely with products from early concepts to launch.";

export function AnimatedHero() {
  const [front, setFront] = useState(2);
  const [loaderReady,setLoaderReady]=useState(false);
  const reduced = useReducedMotion();
  const sectionRef=useRef<HTMLElement>(null);
  const visible=useInView(sectionRef,{once:false,amount:.28});
  const totalLetters=heroText.replaceAll(" ","").length;
  const revealText=reduced||loaderReady&&visible;
  let letterIndex = 0;
  useEffect(()=>{
    const ready=()=>setLoaderReady(true);
    if(document.documentElement.classList.contains("site-ready"))ready();
    window.addEventListener("portfolio:ready",ready);
    return()=>window.removeEventListener("portfolio:ready",ready);
  },[]);
  useEffect(() => {
    if (reduced||!loaderReady) return;
    const timer = window.setInterval(() => setFront((current) => (current + 1) % portraits.length), 2400);
    return () => window.clearInterval(timer);
  }, [loaderReady,reduced]);

  return <section className="f-hero" ref={sectionRef}>
    <motion.div className="portrait-stack" aria-label="Portraits of Newman Ogbo" initial={false} animate={revealText?{opacity:1,y:0,scale:1}:{opacity:0,y:22,scale:.94}} transition={{duration:reduced?0:.72,ease:[.16,1,.3,1]}}>
      {portraits.map((src, index) => {
        const relative = (index - front + portraits.length) % portraits.length;
        const x = relative === 0 ? 0 : relative === 1 ? 55 : -55;
        const rotate = relative === 0 ? 0 : relative === 1 ? 15 : -15;
        return <motion.div key={src} className="portrait-card" animate={{ x, rotate, scale: relative === 0 ? 1.05 : .94, zIndex: relative === 0 ? 3 : relative === 1 ? 2 : 1, opacity: relative === 0 ? 1 : .86 }} transition={{ type: "spring", stiffness: 110, damping: 18 }} onClick={() => setFront(index)}><Image src={src} alt="Newman Ogbo" width={148} height={148} sizes="148px" priority/></motion.div>;
      })}
    </motion.div>
    <h1 aria-label={heroText}>
      <span className="tele-line" aria-hidden="true">{heroText.split(" ").map((word, wordIndex) => <span className="tele-word" key={`${word}-${wordIndex}`}>{word.split("").map((letter, characterIndex) => {const order=letterIndex++;return <motion.i key={`${letter}-${characterIndex}`} initial={false} animate={{ color: revealText?"var(--figma-text)":"var(--figma-soft)" }} transition={{ duration: .18, delay: reduced ? 0 : (revealText ? 0.12 + order * 0.012 : (totalLetters - order) * 0.0025), ease: [0.16, 1, 0.3, 1] }}>{letter}</motion.i>})}</span>)}</span>
    </h1>
    <motion.div className="f-actions" initial={false} animate={revealText?{opacity:1,y:0}:{opacity:0,y:16}} transition={{duration:reduced?0:.58,delay:revealText&&!reduced?.34:0,ease:[.16,1,.3,1]}}><motion.a data-cuelume-press data-cuelume-release whileHover={reduced?undefined:{y:-3,scale:1.02}} whileTap={reduced?undefined:{scale:.97}} transition={{type:"spring",stiffness:420,damping:24}} href="mailto:newman.ogbo.s@gmail.com" className="f-pill"><Mail/> Get in Touch</motion.a><motion.a data-cuelume-press data-cuelume-release whileHover={reduced?undefined:{y:-3,scale:1.02}} whileTap={reduced?undefined:{scale:.97}} transition={{type:"spring",stiffness:420,damping:24}} href="https://calendly.com/newmanogbo" target="_blank" rel="noreferrer" className="f-pill dark"><CalendarDays/> Schedule a Call</motion.a><motion.div className="f-socials" aria-label="Social links">{([
      [Instagram,"Instagram","https://www.instagram.com/i_am_nesky/"],
      [Linkedin,"LinkedIn","https://www.linkedin.com/in/newmanogbo/"],
    ] as const).map(([Icon,label,href],index)=><motion.a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} initial={false} animate={revealText?{opacity:1,y:0}:{opacity:0,y:8}} whileHover={reduced?undefined:{y:-4,rotate:index===1?-6:6,scale:1.08}} whileTap={reduced?undefined:{scale:.9}} transition={{delay:revealText&&!reduced?.46+index*.06:0,type:"spring",stiffness:440,damping:22}}><Icon aria-hidden="true"/><span>{label}</span></motion.a>)}</motion.div></motion.div>
  </section>;
}
