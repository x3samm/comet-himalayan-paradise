import Link from "next/link";
import { Hero, EnclaveTour } from "@/components/home/Hero";
import { WhyCHP } from "@/components/home/WhyCHP";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { StatsSection } from "@/components/home/StatsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { Testimonials } from "@/components/home/Testimonials";

export const metadata = {
  title: { absolute: "CHP Himalayan Paradise | Cottages and stays in Kumaon" },
  description: "Explore CHP Enclave in Pithoragarh, guided walks, camps and extended stays in Uttarakhand.",
};

export default function HomePage() {
  return <main>
    <Hero/>
    <EnclaveTour/>
    <WhyCHP/>
    <ExperiencesSection/>
    <section className="bg-[#123c30] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <h2 className="mb-9 text-4xl font-semibold tracking-tight">Find your place at CHP</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["01", "Private spaces", "Explore a shared retreat for family, friends or your organisation.", "/exclusive-private-spaces"],
            ["02", "Ways to partner", "Compare running a facility, referring guests and investing in a project.", "/gateways"],
            ["03", "Community projects", "Learn about education and mentoring for students from remote communities.", "/comet-educational-services"]
          ].map(([n,title,body,url])=><Link key={n} href={url} className="group border-t border-white/35 py-5">
            <span className="text-sm text-amber-200">{n}</span>
            <h3 className="my-3 text-2xl font-semibold group-hover:underline">{title} ↗</h3>
            <p className="max-w-sm leading-7 text-white/85">{body}</p>
          </Link>)}
        </div>
      </div>
    </section>
    <GallerySection/>
    <Testimonials/>
    <StatsSection/>
    <section className="px-5 py-16 text-center"><h2 className="mb-6 text-4xl font-semibold tracking-tight text-green-950">What would you like to explore?</h2><Link href="/contact" className="chp-action">Talk to CHP ↗</Link></section>
  </main>;
}
