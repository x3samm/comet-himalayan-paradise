import { Masthead } from "@/components/ui/Masthead";
import type { Metadata } from "next";
import { CategoryPdfLink } from "@/components/navigation/CategoryPdfLink";
import { BackToPreviousPage } from "@/components/navigation/BackToPreviousPage";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EcosystemGallery } from "@/components/ecosystem/EcosystemGallery";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dreamSpaces, dreamSpacesHero } from "@/data/chpEcosystem";

export const metadata: Metadata = {
  title: "Dream Space",
  description:
    "Explore CHP's Himalayan Dream Space collection: floral gardens, fruit orchards, herbal living, bonsai, rare gems and distinctive mountain retreats.",
  alternates: {
    canonical: "https://www.thehimalayancamp.com/dream-spaces",
  },
};

export default function DreamSpacesPage() {
  return (
    <main className="bg-stone-50 pt-16">
      {/* ============================================================
          HERO
          ============================================================ */}
      <Masthead category="Personal spaces" title="Gardens & retreats"
        intro="Find a place for an orchard, a garden or a quiet retreat in the hills." src={dreamSpacesHero} />

      {/* ============================================================
          DREAM SPACES COLLECTION
          ============================================================ */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Explore the collection"
            title="Spaces shaped by place and possibility"
            subtitle="Discover CHP concepts designed around nature, connection, and the enduring character of the Himalayas."
          />

          <div className="mt-12 lg:[&>div>:nth-last-child(2)]:col-start-2">
            <EcosystemGallery items={dreamSpaces} layout="dream-spaces" />
          </div>

          <nav aria-label="Explore other CHP collections" className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/biz-facilities" className="rounded-full border border-green-900/20 px-5 py-2.5 text-sm font-semibold text-green-900 transition-colors hover:bg-green-900/5">
              Business Facility
            </Link>
            <Link href="/exclusive-private-spaces" className="rounded-full border border-green-900/20 px-5 py-2.5 text-sm font-semibold text-green-900 transition-colors hover:bg-green-900/5">
              Exclusive Private Spaces
            </Link>
          </nav>

          {/* ============================================================
              OPERATIONS & COMMON SERVICES BUTTON
              ============================================================ */}
          <div className="mt-14 flex justify-center">
            <Link
              href="/chp-operations"
              className="inline-flex items-center gap-2 rounded-full bg-green-900 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-800"
            >
              CHP Operations and Common Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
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
            title="Find the space that speaks to you."
            subtitle="Connect with CHP to learn more about the Dream Space collection."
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
      <div className="flex justify-center px-4 pb-12 pt-4 sm:pb-16">
        <CategoryPdfLink href="https://drive.google.com/file/d/1UxsLb0v74GSFPDqIAo371n9e1dE_QeP9/view?usp=sharing" />
                <BackToPreviousPage fallbackHref="/biz-facilities" />
      </div>

    </main>
  );
}
