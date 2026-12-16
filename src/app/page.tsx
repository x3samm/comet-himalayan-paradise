import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Testimonials } from "@/components/home/Testimonials";
import { albums } from "@/data/gallery";

export const metadata: Metadata = {
  title: { absolute: "Comet Himalayan Paradise | Stays, trails and homes in Kumaon" },
  description: "Explore mountain stays, guided treks, holiday camps and second homes close to the Himalayas in Kumaon, Uttarakhand.",
};

const media = "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/";
const choices = [
  ["Places to stay","Traditional houses, canvas tents and cottages in the hills.",media+"7b1e8f4c-e165-4c62-bef8-3165e7352ace-scaled-chp-cottages.webp","/accommodation"],
  ["Treks & trails","Follow a village path or set out for the Panchachuli peaks.", albums[1].photos[5].src,"/treks"],
  ["Holiday camps","Spend the day outdoors and the evening around a campfire.",media+"a8e99346-84ba-403f-8890-847ef5f58f17-holiday-camp-realistic-tents-under-500kb.webp","/camps"],
];
const pathways = [
  ["Personal spaces","Orchards, gardens and private retreats","/dream-spaces"],
  ["Hospitality & business","Explore opportunities to host, teach or create","/biz-facilities"],
  ["Community projects","Education, farming and local traditions","/purpose-driven-space"],
  ["Partnerships","Find your way to work with CHP","/gateways"],
];

export default function HomePage() {
  return (
    <div className="chp-home">
      <Hero/>
      <section className="estate-wrap" id="discover">
        <div className="spread-title">
          <div><p className="folio">The guest collection</p><h2>Time in the hills</h2></div>
          <Link className="ink-link" href="/experiences">All experiences <ArrowRight size={16}/></Link>
        </div>
        <div className="estate-grid">
          {choices.map(([name, note, src, href]) => (
            <Link key={href} href={href}>
              <div className="print"><Image src={src} fill sizes="(max-width: 760px) 90vw, 30vw" alt=""/></div>
              <h3>{name}<ArrowUpRight size={20}/></h3>
              <p>{note}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="enclave-spread">
        <div className="print"><Image src={media+"62177696-0ba9-4d9f-aaf5-75b042433e8f-scaled-chp-enclave-2.webp"} alt="CHP Enclave cottage concept" fill sizes="(max-width: 760px) 100vw, 55vw"/></div>
        <div>
          <p className="folio">CHP Enclave</p>
          <h2>A second home<br/><em>close to the Himalayas.</em></h2>
          <p>Get to know the planned cottage community at CHP, from the land around the homes to the shared services for residents.</p>
          <Link className="ink-link" href="/chp-enclave">Explore the enclave <ArrowRight size={16}/></Link>
          <Link className="ink-link" href="/chp-enclave#aerial-tour">Aerial tour <ArrowUpRight size={16}/></Link>
        </div>
      </section>
      <section className="estate-wrap hillside">
        <div>
          <p className="folio">Beyond your stay</p><h2>Life at CHP</h2>
          {pathways.map(([name,note,href])=><Link key={href} href={href}><span>{name}<small>{note}</small></span><ArrowUpRight size={18}/></Link>)}
        </div>
        <Link className="print" href="/gallery">
          <Image src={albums[0].photos[5].src} fill alt={albums[0].photos[5].alt} sizes="(max-width: 760px) 90vw, 45vw"/>
          <span>View the gallery <ArrowUpRight size={18}/></span>
        </Link>
      </section>
      <Testimonials/>
      <div className="visit"><p className="folio">Kumaon · Uttarakhand</p><h2>Plan your visit</h2>
      <Link className="paper-link" href="/contact">Contact CHP <ArrowRight size={16}/></Link></div>
    </div>
  );
}
