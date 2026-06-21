"use client";

import { motion } from "framer-motion";
import { Building2, Zap, Coins, MessageCircle, Stethoscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { SectionHeader } from "@/components/shared/SectionHeader";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface USPItem {
  icon: LucideIcon;
  title: string;
  description: string;
  featured?: boolean;
}

const usps: USPItem[] = [
  {
    icon: Building2,
    title: "Klinik Fisik Terpadu",
    description: "Memiliki fasilitas klinik fisik di Bukittinggi untuk kunjungan tatap muka dan konsultasi langsung.",
  },
  {
    icon: Zap,
    title: "Emergency 24 Jam",
    description: "Tim medis siaga 24/7 memberikan respons cepat untuk setiap kebutuhan mendesak Anda.",
    featured: true,
  },
  {
    icon: Coins,
    title: "Harga Transparan",
    description: "Semua paket layanan dengan harga jelas di awal, tanpa ada biaya tersembunyi.",
  },
  {
    icon: MessageCircle,
    title: "Booking Mudah",
    description: "Reservasi langsung melalui WhatsApp dalam hitungan menit, kapan saja dan di mana saja.",
  },
  {
    icon: Stethoscope,
    title: "Tim Medis Tersertifikasi",
    description: "Layanan ditangani langsung oleh dokter dan perawat lokal profesional berpengalaman.",
  },
];

export function USPSection() {
  return (
    <section id="unggulan" className="relative bg-gradient-to-br from-teal-50/80 to-white/60 py-16 md:py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-teal-100/30 to-transparent opacity-50" />
      
      <div className="container relative z-10">
        <SectionHeader
          badge="Mengapa Pilih Kami"
          title="Keunggulan Care One"
          subtitle="Lima pilar utama yang menjadikan kami pilihan terbaik untuk kebutuhan layanan home care Anda."
        />

        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {usps.map((usp, index) => {
            const Icon = usp.icon;
            return (
              <motion.div
                key={usp.title}
                variants={fadeInUp}
                className={cn(
                  "group relative flex flex-col items-start p-8 rounded-2xl transition-all duration-300 w-full",
                  usp.featured
                    ? "bg-gradient-to-br from-teal-600 to-teal-800 text-white ring-2 ring-teal-400/50 shadow-xl hover:-translate-y-1"
                    : "bg-white/70 backdrop-blur-sm border border-teal-200/50 shadow-sm hover:shadow-md hover:border-teal-300/80 hover:-translate-y-1",
                )}
              >
                {/* Numbered Step */}
                <div className={cn("absolute top-6 right-6 text-5xl font-extrabold transition-colors select-none", usp.featured ? "text-white/10 group-hover:text-white/20" : "text-slate-900/5 group-hover:text-primary/10")}>
                  {(index + 1).toString().padStart(2, '0')}
                </div>

                <div
                  className={cn(
                    "flex h-16 w-16 items-center justify-center rounded-2xl mb-6 relative z-10",
                    usp.featured
                      ? "bg-gradient-to-br from-primary to-accent text-white shadow-md"
                      : "bg-teal-50 text-primary border border-teal-100",
                  )}
                >
                  <Icon className="h-8 w-8" aria-hidden="true" />
                </div>

                <h3 className={cn("font-heading text-xl font-bold mb-3 relative z-10", usp.featured ? "text-white" : "text-slate-900")}>
                  {usp.title}
                </h3>

                <p className={cn("text-base leading-relaxed relative z-10", usp.featured ? "text-teal-50" : "text-slate-600")}>
                  {usp.description}
                </p>
                
                {usp.featured && (
                  <div className="mt-6 pt-6 border-t border-teal-400/30 w-full">
                    <span className="inline-flex items-center text-sm font-semibold text-teal-100">
                      <span className="h-2 w-2 rounded-full bg-accent mr-2 animate-pulse" />
                      Prioritas Utama
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default USPSection;
