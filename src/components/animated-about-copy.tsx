"use client";

import { ArrowDownToLine } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const paragraphs=[
  "I’m Newman Ogbo, a Product & Visual Designer with a strong interest in how ideas evolve into usable, meaningful digital products. My journey into design began not with aesthetics, but with curiosity about how people interact with systems, how technology shapes behavior, and how thoughtful structure can simplify complex problems.",
  "Early on, I became drawn to observing everyday challenges around access, connection, and usability. This curiosity gradually led me to design, where I found a discipline that allowed me to combine problem-solving, visual communication, and systems thinking into practical outcomes."
];
const emphasis="Product & Visual Designer";

export function AnimatedAboutCopy(){
  const ref=useRef<HTMLDivElement>(null);
  const visible=useInView(ref,{once:false,amount:.12});
  const reduced=useReducedMotion();
  let order=0;
  return <div className="f-about-copy" ref={ref}>
    <h2>About Me</h2>
    {paragraphs.map((paragraph,paragraphIndex)=>{
      const emphasisStart=paragraph.indexOf(emphasis);
      return <p aria-label={paragraph} key={paragraph}><span aria-hidden="true">{paragraph.split("").map((letter,index)=>{
        const delay=order++*.005;
        const strong=emphasisStart>=0&&index>=emphasisStart&&index<emphasisStart+emphasis.length;
        return <motion.span className={strong?"about-letter emphasized":"about-letter"} key={`${paragraphIndex}-${index}`} initial={false} animate={{color:reduced||visible?(strong?"var(--figma-text)":"var(--figma-muted)"):"var(--figma-soft)"}} transition={{duration:visible?.16:.1,delay:reduced||!visible?0:delay,ease:[.16,1,.3,1]}}>{letter}</motion.span>;
      })}</span></p>;
    })}
    <motion.div className="f-about-actions" initial={reduced?false:{opacity:0,y:10}} animate={visible?{opacity:1,y:0}:{opacity:0,y:10}} transition={{duration:visible?.45:.18,delay:reduced||!visible?0:.65,ease:[.16,1,.3,1]}}><a href="/about">Find Out More</a><a href="/resume/newman-ogbo-resume.pdf" target="_blank" rel="noreferrer"><ArrowDownToLine/> Download Full CV</a></motion.div>
  </div>;
}
