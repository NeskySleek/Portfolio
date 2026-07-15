"use client";

import Image from "next/image";

const images = [1,2,3,4,5,6];
export function GalleryTicker(){return <section className="f-gallery" aria-label="Life and work photographs"><div className="f-gallery-track">{[...images,...images].map((n,index)=><div className={`gallery-item size-${n}`} key={`${n}-${index}`}><Image src={`/figma/life-${n}.png`} alt={index < 6 ? `Newman Ogbo — moment ${n}` : ""} aria-hidden={index >= 6} width={320} height={420}/></div>)}</div></section>}
