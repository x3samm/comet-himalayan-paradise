import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { albums } from "@/data/gallery";

export function Hero() {
  const place = albums[0].photos[0];
  return (
    <section className="relative isolate flex min-h-[min(90svh,900px)] items-end overflow-hidden bg-green-950 text-white">
      <Image src={place.src} alt={place.alt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071e19]/95 via-[#071e19]/45 to-black/25" />
      <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-40 md:px-12 md:pb-24">
        <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em]"><span className="h-px w-10 bg-amber-300"/>Pithoragarh · Uttarakhand</p>
        <h1 className="max-w-3xl text-5xl font-semibold tracking-tight">A place to return to<br/> in Kumaon.</h1>
        <p className="my-6 max-w-xl text-lg leading-relaxed text-white/95">Walk through hillside villages, stay among the pines or explore a second home close to the Himalayas.</p>
        <div className="flex flex-wrap gap-3">
          <Link className="chp-action" href="/chp-enclave">Explore CHP Enclave <ArrowUpRight size={17}/></Link>
          <Link className="chp-action outlined" href="/contact?tab=journey">Plan a visit</Link>
        </div>
      </div>
    </section>
  );
}

export function EnclaveTour() {
  return <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-[2fr_3fr] md:px-12 lg:py-24">
    <div>
      <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-green-800">CHP Enclave · Site tour</p>
      <h2 className="text-4xl font-semibold tracking-tight text-green-950 md:text-5xl">See where the cottages take shape.</h2>
      <p className="my-6 leading-7 text-slate-700">Follow the ridge from above, then explore the cottage plans and shared spaces. Ask our team which homes and services are ready for a visit.</p>
      <Link href="/group-ownership-model" className="font-semibold text-green-900 underline underline-offset-4">How shared ownership works</Link>
    </div>
    <Link href="/chp-enclave#aerial-tour" className="group relative isolate flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-green-950">
      <Image fill sizes="(min-width:768px) 55vw, 100vw" src={albums[0].photos[11].src} alt={albums[0].photos[11].alt} className="-z-10 object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"/>
      <span className="chp-action"><Play size={16}/>Watch the 360° aerial tour</span>
    </Link>
  </section>
}
