"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <motion.div
      data-testid="section-header"
      className={cn("flex flex-col", alignClass, {
        "items-center": align === "center",
        "items-start": align === "left",
      })}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {badge && (
        <motion.span
          variants={fadeInUp}
          className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent"
        >
          {badge}
        </motion.span>
      )}

      <motion.h2
        variants={fadeInUp}
        className="mt-3 font-heading text-h2 font-semibold text-foreground"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className="mt-3 max-w-2xl text-body text-muted-foreground"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
