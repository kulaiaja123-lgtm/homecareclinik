"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Stethoscope, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { slideInLeft, slideInRight, staggerContainer, fadeInUp } from "@/lib/animations";
import { generateEmergencyURL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const TRUST_INDICATORS = [
  "Tim Dokter Bersertifikat",
  "Layanan 24 Jam",
  "Booking via WhatsApp",
] as const;

export function HeroSection() {
  const emergencyURL = generateEmergencyURL();

  return (
    <section
      id="hero"
      className={cn(
        "relative overflow-hidden bg-white/90 backdrop-blur-sm",
        "min-h-[85vh] lg:min-h-screen",
        "flex items-center pb-16 pt-28 md:pb-16 md:pt-0 lg:pb-24",
      )}
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-80 w-80 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-teal-100/30 blur-3xl" aria-hidden="true" />
      
      {/* Subtle radial pattern overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(8,145,178,0.08)_0%,transparent_60%)]"
      />

      <div className="container relative grid gap-12 lg:grid-cols-2">
        {/* ─── Left column: Text content ────────────────────────────────── */}
        <motion.div
          className="order-2 flex flex-col justify-center md:order-1"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Badge */}
          <motion.div variants={slideInLeft} className="mb-2">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-1.5 text-sm font-semibold text-teal-700 shadow-sm backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
              </span>
              Layanan Emergency 24 Jam
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={slideInLeft}
            className="mt-4 font-heading text-h1 font-extrabold leading-[1.1] tracking-tight text-foreground"
          >
            Home Care Profesional <br className="hidden sm:block" />
            <span className="gradient-text">Terpercaya</span> di Bukittinggi
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={slideInLeft}
            className="mt-6 max-w-lg text-body text-slate-600 leading-relaxed"
          >
            Dapatkan layanan perawatan kesehatan profesional langsung di rumah
            Anda — aman, nyaman, dan ditangani oleh tim medis bersertifikat.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={slideInLeft}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {/* Primary CTA — WhatsApp emergency */}
            <Button asChild size="lg" className="h-14 gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-8 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:from-primary/90 hover:to-accent/90">
              <a
                href={emergencyURL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Konsultasi gratis via WhatsApp"
              >
                <Stethoscope className="h-5 w-5" aria-hidden="true" />
                Konsultasi Gratis Sekarang
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>

            {/* Secondary CTA — Services */}
            <Button asChild variant="outline" size="lg" className="h-14 rounded-xl border-2 border-teal-100 bg-white/50 px-8 text-base font-semibold text-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary hover:bg-white hover:text-primary">
              <Link href="/#layanan">Lihat Layanan</Link>
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.ul
            variants={staggerContainer}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3"
            role="list"
          >
            {TRUST_INDICATORS.map((item) => (
              <motion.li
                key={item}
                variants={fadeInUp}
                className="flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <Check
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* ─── Right column: Hero image ─────────────────────────────────── */}
        <motion.div
          className="order-1 flex items-center justify-center md:order-2"
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="relative w-full max-w-lg lg:max-w-xl">
            {/* Background decorative glow */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/30 to-accent/30 opacity-50 blur-2xl filter" />
            <div className="relative rounded-3xl border border-white/60 bg-white/40 p-2 shadow-2xl backdrop-blur-sm" style={{ animation: 'float 6s ease-in-out infinite' }}>
              <Image
                src="/images/hero/hero-main.svg"
                alt="Tim medis Care One Medisline memberikan layanan home care profesional di Bukittinggi"
                width={800}
                height={600}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-auto w-full rounded-2xl bg-white object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
