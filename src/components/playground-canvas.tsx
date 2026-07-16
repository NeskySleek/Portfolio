"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, Minus, Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const tiles = [
  { src: "/figma/life-1.png", label: "Portrait study" },
  { src: "/figma/project-web.png", label: "Lipaworld web" },
  { src: "/figma/life-4.png", label: "Everyday archive" },
  { src: "/images/case-studies/lipaworld/search.gif", label: "Search motion", motion: true },
  { src: "/figma/life-2.png", label: "People and places" },
  { src: "/figma/project-mobile.png", label: "Marketplace wallet" },
  { src: "/figma/life-6.png", label: "Visual notes" },
  { src: "/images/case-studies/lipaworld/voucher.jpg", label: "Voucher flow" },
  { src: "/figma/life-3.png", label: "Studio fragment" },
  { src: "/images/case-studies/lipaworld/profile.jpg", label: "Profile system" },
  { src: "/images/case-studies/lipaworld/categories.jpg", label: "Category system" },
  { src: "/figma/life-5.png", label: "Life lately" },
  { src: "/images/case-studies/lipaworld/marketplace-overview.png", label: "Marketplace overview" },
  { src: "/figma/portrait-main.png", label: "Newman Ogbo" },
  { src: "/images/case-studies/lipaworld/rewards.jpg", label: "Rewards" },
  { src: "/images/case-studies/lipaworld/vouchers.png", label: "Owned vouchers" }
];

type Layout = { cols:number; tileWidth:number; tileHeight:number; gap:number; worldWidth:number; worldHeight:number };
const defaultLayout: Layout = { cols:4, tileWidth:328, tileHeight:226.32, gap:32, worldWidth:1440, worldHeight:1033.28 };
const initialView = { x: 0, y: 0, scale: 1 };
const copies = [-1,0,1];

function wrap(value:number,size:number) {
  if (!size) return value;
  return -(((-value % size) + size) % size);
}

export function PlaygroundCanvas() {
  const [view, setView] = useState(initialView);
  const [layout, setLayout] = useState(defaultLayout);
  const [preview, setPreview] = useState<number|null>(null);
  const drag = useRef<{pointerId:number;x:number;y:number;originX:number;originY:number}|null>(null);

  useEffect(()=>{
    const measure=()=>{
      const width=window.innerWidth;
      const cols=width>=1200?4:width>=800?3:width>=520?2:1;
      const gap=32;
      const tileWidth=(width-gap*cols)/cols;
      const tileHeight=tileWidth*.69;
      const rows=Math.ceil(tiles.length/cols);
      setLayout({cols,tileWidth,tileHeight,gap,worldWidth:width,worldHeight:rows*tileHeight+rows*gap});
    };
    measure();
    window.addEventListener("resize",measure);
    return()=>window.removeEventListener("resize",measure);
  },[]);

  useEffect(()=>{
    if(preview===null)return;
    const close=(event:KeyboardEvent)=>{if(event.key==="Escape")setPreview(null)};
    window.addEventListener("keydown",close);
    return()=>window.removeEventListener("keydown",close);
  },[preview]);

  const zoom=(amount:number)=>setView(current=>({...current,scale:Math.min(1.35,Math.max(.45,current.scale+amount))}));
  const movePreview=(direction:number)=>setPreview(current=>current===null?null:(current+direction+tiles.length)%tiles.length);

  return <section className="playground-page" aria-label="Design playground infinite canvas">
    <div className="infinite-canvas"
      onPointerDown={event=>{if(event.button!==0)return;event.currentTarget.setPointerCapture(event.pointerId);drag.current={pointerId:event.pointerId,x:event.clientX,y:event.clientY,originX:view.x,originY:view.y};}}
      onPointerMove={event=>{const gesture=drag.current;if(!gesture||gesture.pointerId!==event.pointerId)return;const worldWidth=layout.worldWidth*view.scale;const worldHeight=layout.worldHeight*view.scale;setView(current=>({...current,x:wrap(gesture.originX+event.clientX-gesture.x,worldWidth),y:wrap(gesture.originY+event.clientY-gesture.y,worldHeight)}));}}
      onPointerUp={event=>{if(drag.current?.pointerId===event.pointerId)drag.current=null;}}
      onPointerCancel={()=>{drag.current=null;}}
      onWheel={event=>{if(event.ctrlKey||event.metaKey){zoom(event.deltaY>0?-.06:.06);return}setView(current=>({...current,x:wrap(current.x-event.deltaX,layout.worldWidth*current.scale),y:wrap(current.y-event.deltaY,layout.worldHeight*current.scale)}));}}>
      <div className="canvas-plane" style={{transform:`translate3d(${view.x}px,${view.y}px,0) scale(${view.scale})`}}>
        {copies.flatMap(row=>copies.map(column=><div className="canvas-grid" aria-hidden={row!==0||column!==0} style={{left:column*layout.worldWidth,top:row*layout.worldHeight,width:layout.worldWidth,height:layout.worldHeight,gridTemplateColumns:`repeat(${layout.cols}, ${layout.tileWidth}px)`,gridAutoRows:`${layout.tileHeight}px`,gap:layout.gap}} key={`${row}-${column}`}>
          {tiles.map((tile,index)=><button type="button" className="canvas-tile" onPointerDown={event=>event.stopPropagation()} onClick={()=>setPreview(index)} tabIndex={row===0&&column===0?0:-1} aria-label={`Preview ${tile.label}`} key={`${tile.src}-${index}`}>
            <Image src={tile.src} alt="" fill sizes="(max-width: 519px) 100vw, (max-width: 799px) 50vw, (max-width: 1199px) 33vw, 25vw" unoptimized={tile.motion}/><span>Click to preview</span>
          </button>)}
        </div>))}
      </div>
    </div>
    <div className="canvas-controls"><button type="button" onClick={()=>zoom(-.1)} aria-label="Zoom out"><Minus/></button><span>{Math.round(view.scale*100)}%</span><button type="button" onClick={()=>zoom(.1)} aria-label="Zoom in"><Plus/></button><button type="button" onClick={()=>setView(initialView)} aria-label="Reset canvas"><Maximize2/></button></div>
    {preview!==null&&<div className="preview-modal" role="dialog" aria-modal="true" aria-label={`${tiles[preview].label} preview`} onClick={()=>setPreview(null)}>
      <button className="preview-close" type="button" onClick={()=>setPreview(null)} aria-label="Close preview"><X/></button>
      <button className="preview-arrow preview-previous" type="button" onClick={event=>{event.stopPropagation();movePreview(-1)}} aria-label="Previous preview"><ArrowLeft/></button>
      <div className="preview-media" onClick={event=>event.stopPropagation()}><Image src={tiles[preview].src} alt={tiles[preview].label} fill sizes="92vw" unoptimized={tiles[preview].motion}/></div>
      <button className="preview-arrow preview-next" type="button" onClick={event=>{event.stopPropagation();movePreview(1)}} aria-label="Next preview"><ArrowRight/></button>
    </div>}
  </section>;
}
