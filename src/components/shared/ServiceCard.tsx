"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, HeartPulse, Building2, Siren, Baby, Syringe } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { fadeInUp } from "@/lib/animations";

interface ServiceCardProps {
  iconName?: string;
  icon?: LucideIcon;
  title: string;
  description: string;
  href: string;
  color?: string;
}

export function ServiceCard({
  iconName,
  icon: Icon,
  title,
  description,
  href,
  color,
}: ServiceCardProps) {
  const ICON_MAP: Record<string, LucideIcon> = {
    HeartPulse,
    Building2,
    Siren,
    Baby,
    Syringe,
  };
  
  const ResolvedIcon = iconName ? ICON_MAP[iconName] : Icon;

  return (
    <motion.article
      variants={fadeInUp}
      tabIndex={0}
      className={cn(
        "group relative flex flex-col rounded-2xl",
        "bg-white/75 backdrop-blur-md",
        "border border-teal-200/60",
        "shadow-[0_4px_24px_rgba(13,148,136,0.10)]",
        "hover:bg-white/90 hover:shadow-[0_8px_32px_rgba(13,148,136,0.20)]",
        "hover:-translate-y-1.5 hover:border-teal-300/80",
        "transition-all duration-300",
        "p-8 overflow-hidden",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      )}
    >
      {/* Decorative gradient corner on hover */}
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 blur-2xl" />

      <div
        className={cn(
          "mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-teal-100 to-teal-200 text-teal-700 shadow-sm ring-1 ring-teal-200/50",
          "transition-transform duration-300 group-hover:scale-110",
          color,
        )}
      >
        {ResolvedIcon && <ResolvedIcon className="h-7 w-7" />}
      </div>

      <h3 className="font-heading text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">
        {title}
      </h3>

      <p className="mt-3 flex-1 text-base text-slate-600 leading-relaxed">
        {description}
      </p>

      <Link
        href={href}
        className={cn(
          "mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary",
          "transition-all duration-300",
          "hover:gap-3 hover:text-accent",
        )}
      >
        Selengkapnya
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </motion.article>
  );
}
