"use client";

import { Masthead } from "@/components/ui/Masthead";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Filter } from "lucide-react";
import { TrekCard } from "@/components/TrekCard";
import { treks, TrekCategory, Difficulty } from "@/data/treks";

const categories: {
  value: TrekCategory | "all";
  label: string;
}[] = [
  { value: "all", label: "All Treks" },
  { value: "nature", label: "Nature & Discovery" },
  { value: "adventure", label: "Adventure" },
  { value: "cultural", label: "Cultural" },
  { value: "major", label: "Major Expeditions" },
];

const difficulties: {
  value: Difficulty | "all";
  label: string;
}[] = [
  { value: "all", label: "All Levels" },
  { value: "Easy", label: "Easy" },
  { value: "Moderate", label: "Moderate" },
  { value: "Challenging", label: "Challenging" },
  { value: "Strenuous", label: "Strenuous" },
];

export default function TreksPage() {
  const [category, setCategory] = useState<TrekCategory | "all">("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");

  /* =========================================================
     CATEGORY FILTER
  ========================================================= */

  const handleCategoryChange = (value: TrekCategory | "all") => {
    setCategory(value);
    setDifficulty("all");
  };

  /* =========================================================
     DIFFICULTY FILTER
  ========================================================= */

  const handleDifficultyChange = (value: Difficulty | "all") => {
    setDifficulty(value);
    setCategory("all");
  };

  /* =========================================================
     FILTER TREKS
  ========================================================= */

  const filteredTreks = treks.filter((trek) => {
    if (difficulty !== "all") {
      return trek.difficulty === difficulty;
    }

    if (category !== "all") {
      return trek.category === category;
    }

    return true;
  });

  return (
    <>
      {/* =====================================================
          HERO
      ===================================================== */}
      <Masthead category="On foot" title="Treks & trails"
        intro="Walk through Kumaoni villages, follow a forest trail or head for the high passes." src="https://duhvjxxyipcfeywsminh.supabase.co/storage/v1/object/public/chp-gallery/munsyari/view-31.webp" />

      {/* =====================================================
          FILTER BAR
      ===================================================== */}
      <section className="border-b border-slate-100 bg-white py-4 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            {/* CATEGORY FILTER */}
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 shrink-0 text-slate-500" />

              {categories.map((categoryOption) => {
                const isActive =
                  category === categoryOption.value &&
                  difficulty === "all";

                return (
                  <button
                    key={categoryOption.value}
                    type="button"
                    onClick={() =>
                      handleCategoryChange(categoryOption.value)
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-green-900 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {categoryOption.label}
                  </button>
                );
              })}
            </div>

            {/* DIVIDER */}
            <div className="hidden h-5 w-px bg-slate-200 sm:block" />

            {/* DIFFICULTY FILTER */}
            <div className="flex flex-wrap items-center gap-2">
              {difficulties.map((difficultyOption) => {
                const isActive =
                  difficulty === difficultyOption.value &&
                  category === "all";

                return (
                  <button
                    key={difficultyOption.value}
                    type="button"
                    onClick={() =>
                      handleDifficultyChange(difficultyOption.value)
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-green-900 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {difficultyOption.label}
                  </button>
                );
              })}
            </div>

            {/* RESULT COUNT */}
            <span className="ml-auto shrink-0 text-xs font-semibold text-slate-600">
              {filteredTreks.length}{" "}
              {filteredTreks.length === 1 ? "trek" : "treks"}
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================
          TREK GRID
      ===================================================== */}
      <section className="bg-stone-50 py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredTreks.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-lg text-slate-500">
                No treks match your filters.
              </p>

              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setDifficulty("all");
                }}
                className="mt-4 text-sm font-semibold text-green-900 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              {/* Trek cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredTreks.map((trek, index) => (
                  <motion.div
                    key={trek.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(index * 0.04, 0.4),
                    }}
                    className="h-full"
                  >
                    <TrekCard trek={trek} className="h-full" />
                  </motion.div>
                ))}
              </div>

              {/* Back to Home */}
              <div className="flex justify-center pt-10">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-green-900 bg-white px-5 py-2.5 text-sm font-semibold text-green-900 shadow-sm transition-all duration-200 hover:bg-green-900 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Home
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}