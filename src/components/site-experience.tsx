"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";

const homeAssets = [
  "/figma/portrait-side-1.png", "/figma/portrait-side-2.png", "/figma/portrait-main.png",
  "/figma/project-web.png", "/figma/project-mobile.png",
  ...Array.from({ length: 6 }, (_, index) => `/figma/life-${index + 1}.png`)
];

const playgroundAssets = [
  ...Array.from({ length: 6 }, (_, index) => `/figma/life-${index + 1}.png`),
  "/figma/project-web.png", "/figma/project-mobile.png", "/figma/portrait-main.png",
  "/images/case-studies/lipaworld/search.gif", "/images/case-studies/lipaworld/voucher.jpg",
  "/images/case-studies/lipaworld/profile.jpg", "/images/case-studies/lipaworld/categories.jpg",
  "/images/case-studies/lipaworld/marketplace-overview.png", "/images/case-studies/lipaworld/rewards.jpg",
  "/images/case-studies/lipaworld/vouchers.png"
];

const aboutAssets = Array.from(
  { length: 11 },
  (_, index) => `/images/about/gallery-${index + 1}.png`
);

export function SiteExperience(){
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [loading,setLoading] = useState(true);
  const [progress,setProgress] = useState(0);

  useLayoutEffect(()=>{
    const root=document.documentElement;
    const firstVisit=!sessionStorage.getItem("newman-loaded");
    const playground=pathname==="/playground";
    const home=pathname==="/";
    const about=pathname==="/about";
    if((!firstVisit&&!playground&&!home&&!about)||reduced){setLoading(false);setProgress(100);return;}
    root.classList.add("site-loading");
    setLoading(true);
    setProgress(0);
    let cancelled=false;
    let done=0;
    let target=0;
    const assets=playground?playgroundAssets:about?aboutAssets:home?homeAssets:[];
    const total=assets.length+1;
    const mark=()=>{done+=1;target=Math.round(done/total*100);};
    const ticker=window.setInterval(()=>setProgress(current=>current<target?Math.min(current+2,target):current),40);
    const images=assets.map(src=>new Promise<void>(resolve=>{const image=new Image();image.onload=image.onerror=()=>{mark();resolve()};image.src=src;}));
    const fonts=document.fonts.ready.then(()=>mark());
    const minimum=new Promise(resolve=>setTimeout(resolve,home?3000:about?1800:1200));
    Promise.all([Promise.all(images),fonts,minimum]).then(()=>{
      if(cancelled)return;
      window.clearInterval(ticker);
      setProgress(100);
      setTimeout(()=>{if(cancelled)return;setLoading(false);root.classList.remove("site-loading");sessionStorage.setItem("newman-loaded","true")},650);
    });
    return()=>{cancelled=true;window.clearInterval(ticker);root.classList.remove("site-loading")};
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
        const state=rect.top>viewport*.45?"before":rect.bottom<viewport*.55?"after":"active";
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
    {pathname==="/playground"?<div className="loader-playground-copy"><span>Design playground</span><strong>Fragments, experiments<br/>and things in motion.</strong><p>Drag or scroll to explore · Ctrl + scroll to zoom</p></div>:<div className="loader-mark"><motion.span initial={{y:"110%"}} animate={{y:0}} transition={{duration:.7,ease:[.16,1,.3,1]}}>N</motion.span><motion.span initial={{y:"110%"}} animate={{y:0}} transition={{duration:.7,delay:.08,ease:[.16,1,.3,1]}}>O</motion.span></div>}
    <div className="loader-bottom"><span>{pathname==="/playground"?"Loading playground assets":pathname==="/about"?"Loading biography & moments":"Loading selected work"}</span><strong>{String(progress).padStart(2,"0")}</strong><div><motion.i animate={{scaleX:progress/100}} transition={{duration:.3,ease:"easeOut"}}/></div></div>
  </motion.div>}</AnimatePresence>;
}
