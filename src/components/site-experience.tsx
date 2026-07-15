"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const homeAssets = [
  "/figma/portrait-side-1.png", "/figma/portrait-side-2.png", "/figma/portrait-main.png",
  "/figma/project-web.png", "/figma/project-mobile.png",
  ...Array.from({ length: 6 }, (_, index) => `/figma/life-${index + 1}.png`)
];

export function SiteExperience(){
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [loading,setLoading] = useState(true);
  const [progress,setProgress] = useState(0);

  useEffect(()=>{
    const root=document.documentElement;
    const firstVisit=!sessionStorage.getItem("newman-loaded");
    if(!firstVisit||reduced){setLoading(false);setProgress(100);return;}
    root.classList.add("site-loading");
    let done=0;
    const assets=pathname==="/"?homeAssets:[];
    const total=assets.length+1;
    const mark=()=>{done+=1;setProgress(Math.round(done/total*100));};
    const images=assets.map(src=>new Promise<void>(resolve=>{const image=new Image();image.onload=image.onerror=()=>{mark();resolve()};image.src=src;}));
    const fonts=document.fonts.ready.then(()=>mark());
    const minimum=new Promise(resolve=>setTimeout(resolve,1200));
    const safety=new Promise(resolve=>setTimeout(resolve,6500));
    Promise.race([Promise.all([Promise.all(images),fonts,minimum]),safety]).then(()=>{
      setProgress(100);
      setTimeout(()=>{setLoading(false);root.classList.remove("site-loading");sessionStorage.setItem("newman-loaded","true")},280);
    });
    return()=>root.classList.remove("site-loading");
  },[pathname,reduced]);

  useEffect(()=>{
    if(loading)return;
    const sections=[...document.querySelectorAll<HTMLElement>(".figma-home > section")];
    sections.forEach(section=>section.classList.add("scroll-section"));
    let frame=0;
    const update=()=>{
      const viewport=window.innerHeight;
      sections.forEach(section=>{
        const rect=section.getBoundingClientRect();
        const state=rect.top>viewport*.58?"before":rect.bottom<viewport*.42?"after":"active";
        section.classList.toggle("section-active",state==="active");
        section.classList.toggle("section-before",state==="before");
        section.classList.toggle("section-after",state==="after");
      });
      frame=0;
    };
    const requestUpdate=()=>{if(!frame)frame=requestAnimationFrame(update)};
    update();
    window.addEventListener("scroll",requestUpdate,{passive:true});
    window.addEventListener("resize",requestUpdate);
    return()=>{
      if(frame)cancelAnimationFrame(frame);
      window.removeEventListener("scroll",requestUpdate);
      window.removeEventListener("resize",requestUpdate);
      sections.forEach(section=>section.classList.remove("scroll-section","section-visible","section-active","section-before","section-after"));
    };
  },[loading,pathname]);

  return <AnimatePresence>{loading&&<motion.div className="site-loader" initial={{opacity:1}} exit={{opacity:0,y:"-4%"}} transition={{duration:.65,ease:[.76,0,.24,1]}} aria-live="polite" aria-label={`Loading portfolio, ${progress}%`}>
    <div className="loader-mark"><motion.span initial={{y:"110%"}} animate={{y:0}} transition={{duration:.7,ease:[.16,1,.3,1]}}>N</motion.span><motion.span initial={{y:"110%"}} animate={{y:0}} transition={{duration:.7,delay:.08,ease:[.16,1,.3,1]}}>O</motion.span></div>
    <div className="loader-bottom"><span>Loading selected work</span><strong>{String(progress).padStart(2,"0")}</strong><div><motion.i animate={{scaleX:progress/100}} transition={{duration:.3,ease:"easeOut"}}/></div></div>
  </motion.div>}</AnimatePresence>;
}
