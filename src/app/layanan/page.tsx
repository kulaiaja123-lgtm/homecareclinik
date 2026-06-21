import type { Metadata } from "next";
import Link from "next/link";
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
import { CLINIC_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Layanan Kami | Care One Medisline",
  description:
    "Jelajahi layanan kesehatan profesional Care One Medisline — Home Care, Hospital Care, Emergency Caregiver, Paket Khitan, dan Infus Vitamin di Bukittinggi.",
};

const ICON_MAP: Record<string, LucideIcon> = {
  HeartPulse,
  Building2,
  Siren,
  Baby,
  Syringe,
};

export default function LayananPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('/images/pattern-diagonal.svg')] bg-repeat opacity-10" />
        <div className="container relative z-10 text-center">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white">
            Layanan Kami
          </span>
          <h1 className="mt-4 font-heading text-h1 font-bold text-white">
            Layanan Kesehatan Kami
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-body text-white/80">
            Care One Medisline menyediakan berbagai layanan kesehatan profesional
            untuk memenuhi kebutuhan Anda dan keluarga.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-background-alt py-16 md:py-24">
        <div className="container">
          <SectionHeader
            badge="Pilihan Layanan"
            title="Semua Layanan Kami"
            subtitle="Kami menyediakan lima layanan unggulan yang dirancang untuk memberikan perawatan kesehatan terbaik sesuai kebutuhan Anda."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-background py-16 md:py-24">
        <div className="container text-center">
          <h2 className="font-heading text-h2 font-semibold text-foreground">
            Siap untuk Memesan Layanan?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-body text-muted-foreground">
            Booking sekarang dan dapatkan perawatan kesehatan profesional dari tim
            medis {CLINIC_INFO.shortName} yang bersertifikat.
          </p>
          <Link
            href="/booking"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-button font-semibold text-primary-foreground shadow-md transition-all duration-200 hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Booking Sekarang
          </Link>
        </div>
      </section>
    </main>
  );
}
