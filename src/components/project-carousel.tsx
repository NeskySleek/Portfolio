"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, Link as LinkIcon, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type WorkItem = {
  image: string;
  title: string;
  slug: string;
  year: string;
  caseStudyAvailable: boolean;
  liveUrl: string | null;
  storeLinks?: { ios: string; android: string };
};

const work: WorkItem[] = [
  { image: "/figma/project-web.png", title: "Defining Lipaworld Marketplace Web App", slug: "lipaworld-webapp", year: "2025", caseStudyAvailable: true, liveUrl: null },
  {
    image: "/figma/project-mobile.png",
    title: "Building the Lipaworld Mobile App: Marketplace × Wallet Integration",
    slug: "lipaworld-mobile",
    year: "2025",
    caseStudyAvailable: true,
    liveUrl: null,
    storeLinks: {
      ios: "https://apps.apple.com/ng/app/lipaworld-global-banking/id6741941392",
      android: "https://play.google.com/store/apps/details?id=com.lipaworld",
    },
  },
  { image: "/images/case-studies/Cuppidart/Cover.png", title: "Cuppidart — Designing a Digital Love-Letter Experience", slug: "cuppidart", year: "MVP", caseStudyAvailable: true, liveUrl: "https://cupiddart.com/" },
  { image: "/images/case-studies/lets-go-drive/Cover.png", title: "Let’s Go Drive — Designing a Clearer Car-Rental Journey", slug: "lets-go-drive", year: "Customer MVP", caseStudyAvailable: true, liveUrl: null }
];

function appStoreUrl(item: WorkItem) {
  if (!item.storeLinks) return item.liveUrl;
  return /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent)
    ? item.storeLinks.ios
    : item.storeLinks.android;
}

function ProjectSlide({item,index,active,cursorEnabled,onOpen,onCursor,onCursorLeave}:{item:WorkItem;index:number;active:boolean;cursorEnabled:boolean;onOpen:()=>void;onCursor:(x:number,y:number,locked:boolean)=>void;onCursorLeave:()=>void}){
  const cardRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const centered = useInView(cardRef, { once: false, amount: .01, margin: "-43% 0px -43% 0px" });
  const [hasEntered, setHasEntered] = useState(false);
  useEffect(() => {
    if (centered) setHasEntered(true);
  }, [centered]);
  const updateCursor = (event: React.PointerEvent<HTMLElement>) => {
    if (!cursorEnabled || (event.target as HTMLElement).closest(".project-actions")) {
      onCursorLeave();
      return;
    }
    onCursor(event.clientX,event.clientY,!item.caseStudyAvailable);
  };
  const revealed = reduced || centered;
  const hiddenState = hasEntered ? {opacity:0,y:-16,scale:.99} : {opacity:0,y:42,scale:.985};
  return <motion.article ref={cardRef} data-active={active} data-available={item.caseStudyAvailable} data-cuelume-release={item.caseStudyAvailable?"page":undefined} aria-current={active?"true":undefined} role={item.caseStudyAvailable?"link":undefined} tabIndex={item.caseStudyAvailable?0:-1} initial={false} animate={revealed?{opacity:1,y:0,scale:1}:hiddenState} transition={revealed?{duration:reduced?0:.72,delay:index*.055,ease:[.16,1,.3,1]}:{duration:reduced?0:.38,delay:0,ease:[.55,0,1,.45]}} onClick={()=>item.caseStudyAvailable&&onOpen()} onKeyDown={event=>{if(item.caseStudyAvailable&&(event.key==="Enter"||event.key===" ")){event.preventDefault();onOpen()}}} onPointerEnter={updateCursor} onPointerMove={updateCursor} onPointerLeave={onCursorLeave}>
    <div className="project-image"><Image src={item.image} alt={item.title} width={508} height={306}/><span>0{index+1}</span></div>
    <h3>{item.title}</h3><div className="project-actions" onPointerEnter={onCursorLeave}>
      {item.liveUrl||item.storeLinks?<a href={item.liveUrl??item.storeLinks?.android} target="_blank" rel="noreferrer" onClick={event=>{event.stopPropagation();if(item.storeLinks){event.preventDefault();const url=appStoreUrl(item);if(url)window.open(url,"_blank","noopener,noreferrer")}}}><LinkIcon/> {item.storeLinks?"View live app":"View live link"}</a>:<span className="project-action-disabled" aria-disabled="true"><Lock/> Live link unavailable</span>}
      {item.caseStudyAvailable?<Link href={`/work/${item.slug}`} onClick={event=>event.stopPropagation()}><FileText/> View case study</Link>:<span className="project-action-disabled" aria-disabled="true"><Lock/> Case study unavailable</span>}
      <time>{item.year}</time>
    </div>
  </motion.article>;
}

export function ProjectCarousel({currentSlug,variant="home"}:{currentSlug?:string;variant?:"home"|"related"}={}){
  const items=currentSlug?work.filter(item=>item.slug!==currentSlug):work;
  const router=useRouter();
  const rail = useRef<HTMLDivElement>(null);
  const [active,setActive] = useState(0);
  const [cursorEnabled,setCursorEnabled] = useState(false);
  const [cursor,setCursor] = useState({visible:false,x:0,y:0,locked:false});
  useEffect(()=>{
    const hide=()=>setCursor(current=>current.visible?{...current,visible:false}:current);
    const check=(event:PointerEvent)=>{if(!(event.target as Element|null)?.closest(".f-project-rail article"))hide()};
    window.addEventListener("pointermove",check,{passive:true});
    window.addEventListener("pointercancel",hide);
    window.addEventListener("scroll",hide,{passive:true});
    window.addEventListener("blur",hide);
    return()=>{window.removeEventListener("pointermove",check);window.removeEventListener("pointercancel",hide);window.removeEventListener("scroll",hide);window.removeEventListener("blur",hide)};
  },[]);
  useEffect(()=>{
    const query=window.matchMedia("(min-width: 701px) and (hover: hover) and (pointer: fine)");
    const sync=()=>{setCursorEnabled(query.matches);if(!query.matches)setCursor(current=>({...current,visible:false}))};
    sync();
    query.addEventListener("change",sync);
    return()=>query.removeEventListener("change",sync);
  },[]);
  const scrollTo = (index:number) => {
    const next=Math.max(0,Math.min(items.length-1,index));
    const card=rail.current?.querySelectorAll<HTMLElement>("article")[next];
    card?.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});
    setActive(next);
  };
  const move = (direction: number) => {
    scrollTo(active+direction);
  };
  const syncActive=()=>{
    if(!rail.current)return;
    const center=rail.current.scrollLeft+rail.current.clientWidth/2;
    const cards=[...rail.current.querySelectorAll<HTMLElement>("article")];
    const nearest=cards.reduce((best,card,index)=>Math.abs(card.offsetLeft+card.offsetWidth/2-center)<Math.abs(cards[best].offsetLeft+cards[best].offsetWidth/2-center)?index:best,0);
    if(nearest!==active)setActive(nearest);
  };
  return <section className={`f-projects project-carousel-shared ${variant==="related"?"case-projects":""}`} id={variant==="home"?"projects":undefined} data-cursor-enabled={cursorEnabled}>
    <div className="project-heading"><h2>{variant==="related"?"Explore more projects":"My Projects"}</h2><div className="carousel-meta"><span>0{active+1} / 0{items.length}</span><div className="carousel-controls"><button data-cuelume-release="page" onClick={()=>move(-1)} disabled={active===0} aria-label="Previous projects"><ArrowLeft/></button><button data-cuelume-release="page" onClick={()=>move(1)} disabled={active===items.length-1} aria-label="Next projects"><ArrowRight/></button></div></div></div>
    <div className="carousel-window"><div className="f-project-rail" ref={rail} onScroll={cursorEnabled?syncActive:undefined}>{items.map((item,index)=><ProjectSlide item={item} index={index} active={active===index} cursorEnabled={cursorEnabled} onOpen={()=>router.push(`/work/${item.slug}`)} onCursor={(x,y,locked)=>setCursor({visible:true,x,y,locked})} onCursorLeave={()=>setCursor(current=>({...current,visible:false}))} key={item.title}/>)}</div></div>
    <div className={`project-card-cursor${cursor.visible?" is-visible":""}${cursor.locked?" is-locked":""}`} style={{left:cursor.x,top:cursor.y}} aria-hidden="true">{cursor.locked?<><Lock/> Locked</>:"View case study"}</div>
  </section>;
}
