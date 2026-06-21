"use client";

import { motion } from "framer-motion";
import {
  HeartPulse,
  Building2,
  Siren,
  Baby,
  Syringe,
  type LucideIcon,
} from "lucide-react";

import { SectionHeader } from "@/components/shared/SectionHeader";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { services } from "@/content/services";
import { staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  HeartPulse,
  Building2,
  Siren,
  Baby,
  Syringe,
};

export function ServicesSection() {
  return (
    <section
      id="layanan"
      className={cn("scroll-mt-20 bg-gradient-to-br from-teal-50/60 via-white/80 to-teal-100/40 py-16 md:py-24")}
    >
      <div className="container">
        <SectionHeader
          title="Layanan Kami"
          subtitle="Kami menyediakan berbagai layanan kesehatan profesional untuk memenuhi kebutuhan Anda."
        />

        <motion.div
          className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => {
            return (
               <ServiceCard
                key={service.slug}
                iconName={service.icon}
                title={service.title}
                description={service.shortDescription}
                href={`/layanan/${service.slug}`}
              />
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
