"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  primary?: boolean;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  primary = false,
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeaderProps) {
  const Heading = primary ? "h1" : "h2";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{ duration: 0.6 }}
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.2em] mb-3",
            light ? "text-orange-300" : "text-orange-500"
          )}
        >
          {eyebrow}
        </p>
      )}
      {title && <Heading
        className={cn(
          "text-3xl sm:text-4xl font-bold leading-tight tracking-tight",
          light ? "text-white" : "text-slate-800"
        )}
      >
        {title}
      </Heading>}
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            light ? "text-white/65" : "text-slate-500"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
