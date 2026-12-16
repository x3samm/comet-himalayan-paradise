"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { albums } from "@/data/gallery";

const scenes = [
  { photo: albums[1].photos[0], place: "Munsiyari", lead: "A slower rhythm", end: "in Kumaon.", action: "Explore CHP", href: "#discover" },
  { photo: albums[0].photos[3], place: "Barabisi", lead: "On the trails", end: "through the pines.", action: "Find a trek", href: "/treks" },
  { photo: albums[0].photos[11], place: "Around CHP", lead: "A hillside", end: "to call home.", action: "Visit CHP Enclave", href: "/chp-enclave" },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const scene = scenes[index];
  function move(step: number) {
    setIndex(current => (current + step + scenes.length) % scenes.length);
  }
  return (
    <section className="vista" aria-label="Discover Kumaon" aria-roledescription="carousel">
      {scenes.map(({photo}, i) => (
        <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" priority={i === 0}
          aria-hidden={index !== i} className={i === index ? "in-view" : ""} />
      ))}
      <div className="vista-copy" aria-live="polite" aria-atomic="true">
        <div key={index}>
          <p className="folio">Comet Himalayan Paradise</p>
          <h1>{scene.lead}<br/><em>{scene.end}</em></h1>
          <Link className="paper-link" href={scene.href}>{scene.action}<ArrowRight size={17}/></Link>
        </div>
      </div>
      <div className="vista-foot">
        <a href="#discover" aria-label="Scroll to stays and experiences"><ArrowDown size={17}/> Uttarakhand, India</a>
        <div className="vista-picker">
          <span>{scene.place}</span>
          <span aria-label={`Slide ${index+1} of 3`}>0{index+1} &nbsp; / &nbsp; 03</span>
          <button type="button" onClick={()=>move(-1)} aria-label="Previous landscape"><ArrowLeft size={18}/></button>
          <button type="button" onClick={()=>move(1)} aria-label="Next landscape"><ArrowRight size={18}/></button>
        </div>
      </div>
    </section>
  );
}
