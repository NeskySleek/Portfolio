"use client";

import Image from "next/image";

const images = [
  "/ticker/ticker-01.jpeg", "/ticker/ticker-02.jpeg", "/ticker/ticker-03.jpeg", "/ticker/ticker-04.jpeg",
  "/ticker/ticker-05.jpeg", "/ticker/ticker-06.jpeg", "/ticker/ticker-07.jpeg", "/ticker/ticker-08.jpeg",
  "/ticker/ticker-09.jpeg", "/ticker/ticker-10.jpeg", "/ticker/ticker-11.jpeg", "/ticker/ticker-12.jpeg",
  "/ticker/ticker-13.png", "/ticker/ticker-14.png", "/ticker/ticker-15.png", "/ticker/ticker-16.png",
];

export function GalleryTicker(){return <section className="f-gallery" aria-label="Life and work photographs"><div className="f-gallery-track">{[...images,...images].map((src,index)=><div className={`gallery-item size-${index % 6 + 1}`} key={`${src}-${index}`}><Image src={src} alt={index < images.length ? `A moment from Newman Ogbo's life and work ${index+1}` : ""} aria-hidden={index >= images.length} width={320} height={420}/></div>)}</div></section>}
