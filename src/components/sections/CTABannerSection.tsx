"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";

import { scaleIn } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { generateEmergencyURL, openWhatsApp } from "@/lib/whatsapp";

export function CTABannerSection() {
  const handleWhatsAppClick = () => {
    openWhatsApp(generateEmergencyURL());
  };

  return (
    <section
      id="cta-banner"
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-600 py-20 lg:py-28"
      )}
      aria-labelledby="cta-banner-heading"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/images/pattern-diagonal.svg')] bg-repeat opacity-[0.03]" />
      
      <div className="container relative z-10">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-teal-50 font-medium text-sm mb-6">
            Layanan Terpercaya Sejak 2020
          </span>
          
          <h2
            id="cta-banner-heading"
            className="text-4xl md:text-5xl font-extrabold font-heading text-white leading-tight mb-6"
          >
            Butuh Perawatan Medis Profesional di Rumah?
          </h2>
          
          <p className="text-lg md:text-xl text-teal-50/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Tim medis kami siap datang ke rumah Anda. Layanan cepat, aman, dan ditangani langsung oleh dokter dan perawat tersertifikasi.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-bold text-teal-800 shadow-lg shadow-black/10 transition-all duration-300 hover:bg-teal-50 hover:shadow-xl hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-700"
              aria-label="Hubungi sekarang via WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
              Konsultasi via WhatsApp
            </button>

            <Link
              href="/layanan"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-white/20 hover:border-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Lihat Semua Layanan
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-teal-100">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Respons Cepat
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Dokter Bersertifikat
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Alat Medis Steril
            </span>
          </div>

          <p className="mt-6 text-sm text-teal-50/70">
            Atau hubungi kami langsung di: <a href="https://wa.me/62811666584" className="font-bold hover:text-white transition-colors">0811 666 584</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default CTABannerSection;
