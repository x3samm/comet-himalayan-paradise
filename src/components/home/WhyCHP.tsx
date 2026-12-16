"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Map,
  Sun,
  Users,
  Leaf,
  Compass,
  Heart,
  Clock,
  Star,
  ArrowRight,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";

const features = [
  {
    icon: Sun,
    title: "Mountain mornings",
    image: "/images/driving-factors/cool summers.png",
    description:
      "Watch the light move across the terraced fields before heading out for a village walk.",
    color: "bg-amber-50 text-amber-600",
    surface: "bg-amber-50/70",
  },
  {
    icon: Shield,
    title: "Plan at your pace",
    image: "/images/driving-factors/safety first.png",
    description:
      "Compare duration and difficulty before choosing a short outing or a multi-day trek.",
    color: "bg-sky-50 text-sky-600",
    surface: "bg-sky-50/70",
  },
  {
    icon: Map,
    title: "Local guides",
    image: "/images/driving-factors/Expert guided experience.png",
    description:
      "Ask a guide about the birds, crops and village traditions you encounter along the way.",
    color: "bg-green-50 text-green-600",
    surface: "bg-green-50/70",
  },
  {
    icon: Users,
    title: "For Every Traveler",
    description:
      "Programs designed for children (5+), families, students, working professionals, and senior citizens alike.",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Leaf,
    title: "Responsible Tourism",
    description:
      "We operate with deep respect for Himalayan ecosystems — minimal-impact camping and community-first practices.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Compass,
    title: "Fully Customizable",
    description:
      "1-day adventures to 45-day expeditions — mix treks, camps, wellness, culture, and wildlife to build your perfect journey.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Heart,
    title: "Wellness Integrated",
    description:
      "Yoga, meditation, organic food, and forest bathing are woven into every program for holistic mountain wellness.",
    color: "bg-rose-50 text-rose-600",
  },
  {
    icon: Clock,
    title: "Hassle-Free Planning",
    description:
      "Pickup & drop, accommodation, meals, permits, and guides — we handle every detail so you just show up and breathe.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Star,
    title: "Authentic Experiences",
    description:
      "No manufactured tourism. Real village visits, genuine cultural exchange, and honest Himalayan wilderness.",
    color: "bg-indigo-50 text-indigo-600",
  },
];

export function WhyCHP() {
  return (
    <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Why choose CHP?"
          subtitle="Start with the landscape, the people and the pace of your visit."
        />

        <StaggerContainer
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.08}
        >
          {features.slice(0, 3).map((f) => (
              <StaggerItem key={f.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden rounded-2xl border border-white/80 bg-slate-100 shadow-sm transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="bg-white p-7"><f.icon className="mb-6 text-green-800" aria-hidden="true"/><h3 className="text-xl font-semibold text-green-950">{f.title}</h3><p className="mt-3 leading-7 text-slate-700">{f.description}</p></div>
                </motion.div>
              </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Link
            href="/why-chp"
            className="inline-flex items-center gap-2 bg-[#1b4332] hover:bg-[#143225] text-white font-semibold text-sm px-8 py-3.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-green-950/25 hover:-translate-y-0.5"
          >
            More about CHP →
          </Link>
        </div>
      </div>
    </section>
  );
}
