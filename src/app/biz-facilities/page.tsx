import { Masthead } from "@/components/ui/Masthead";
import type { Metadata } from "next";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EcosystemGallery } from "@/components/ecosystem/EcosystemGallery";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { bizFacilities, bizFacilitiesHero } from "@/data/chpEcosystem";

export const metadata: Metadata = {
  title: "Business Facility",
  description:
    "Explore CHP's Himalayan business facilities, from dining and hospitality to wellness, learning, adventure, celebrations and film production.",
  alternates: {
    canonical: "https://www.thehimalayancamp.com/biz-facilities",
  },
};

export default function BizFacilitiesPage() {
  return (
    <main className="bg-stone-50 pt-16">
      {/* ============================================================
          HERO
          ============================================================ */}
      <Masthead category="Partnerships" title="Business spaces"
        intro="Explore places to host, cook, teach and create in Kumaon." src={bizFacilitiesHero} />

      {/* ============================================================
          BUSINESS FACILITIES COLLECTION
          ============================================================ */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The collection"
            title="Business concepts with a Himalayan setting"
            subtitle="Explore the facilities envisioned to support memorable, varied experiences across the CHP ecosystem."
          />

          {/* 
            IMPORTANT:
            EcosystemGallery normally uses object-cover, which crops
            parts of the artwork when the source image ratio differs
            from the card ratio.

            object-contain keeps the COMPLETE image visible inside
            the card without cropping any part of the artwork.
          */}
          <div
            className="
              mt-12
              [&_img]:!object-contain
              [&_img]:!object-center
              xl:[&>div>:nth-last-child(2)]:col-start-2
            "
          >
            <EcosystemGallery items={bizFacilities} />
          </div>

          <nav aria-label="Explore other CHP collections" className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/dream-spaces" className="rounded-full border border-green-900/20 px-5 py-2.5 text-sm font-semibold text-green-900 transition-colors hover:bg-green-900/5">
              Dream Space
            </Link>
            <Link href="/exclusive-private-spaces" className="rounded-full border border-green-900/20 px-5 py-2.5 text-sm font-semibold text-green-900 transition-colors hover:bg-green-900/5">
              Exclusive Private Spaces
            </Link>
          </nav>
        </div>
      </section>

      {/* ============================================================
          CTA
          ============================================================ */}
      <section className="bg-green-950 py-16 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeader
            light
            eyebrow="Begin a conversation"
            title="Explore your next business opportunity."
            subtitle="Connect with CHP to discuss the Business Facility collection and opportunities within the Himalayan ecosystem."
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-orange-400"
            >
              Contact CHP
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-green-900 bg-white px-5 py-2.5 text-sm font-semibold text-green-900 shadow-sm transition-all duration-200 hover:bg-green-900 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
