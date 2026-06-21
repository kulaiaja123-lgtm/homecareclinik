import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Award, FileCheck, BadgeCheck } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PageHero } from "@/components/shared/PageHero";
import { team } from "@/content/team";
import { CLINIC_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali Klinik Care One Medisline — tim dokter, perawat, dan legalitas kami di Bukittinggi.",
};

const LEGAL_DOCUMENTS = [
  {
    title: "Izin Klinik",
    description: "Izin Pendirian Klinik No. 503/PERIZINAN/2024 dari Dinas Kesehatan Kota Bukittinggi.",
    icon: FileCheck,
  },
  {
    title: "SIK Dokter Aktif",
    description: "Surat Izin Praktik Dokter (SIK) yang valid dan aktif untuk seluruh tim dokter kami.",
    icon: BadgeCheck,
  },
  {
    title: "STR Perawat",
    description: "Surat Tanda Registrasi (STR) perawat yang terdaftar di Kementerian Kesehatan RI.",
    icon: Award,
  },
  {
    title: "Sertifikat BNSP",
    description: "Sertifikasi kompetensi dari Badan Nasional Sertifikasi Profesi untuk tenaga medis kami.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Section 1 — Page Hero */}
      <PageHero
        title="Tentang Kami"
        description="Mengenal lebih dekat Klinik Care One Medisline — tim profesional, layanan unggulan, dan komitmen kami dalam menjaga kesehatan masyarakat Bukittinggi."
        badge="Tentang Kami"
        breadcrumbs={[{ label: "Tentang Kami" }]}
      />

      {/* Section 2 — Profil Klinik */}
      <section className="bg-background py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Kiri — Teks */}
            <div>
              <SectionHeader
                badge="Profil Klinik"
                title="Klinik Care One Medisline"
                subtitle="Klinik home care profesional yang berdiri sejak tahun 2020 di jantung Kota Bukittinggi."
                align="left"
              />
              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="font-heading text-h4 font-semibold text-foreground">
                    Alamat
                  </h3>
                  <p className="mt-1 text-body text-muted-foreground">
                    {CLINIC_INFO.address}
                  </p>
                </div>
                <div>
                  <h3 className="font-heading text-h4 font-semibold text-foreground">
                    Berdiri Sejak
                  </h3>
                  <p className="mt-1 text-body text-muted-foreground">
                    Tahun 2020 — melayani masyarakat Bukittinggi dan sekitarnya dengan dedikasi tinggi.
                  </p>
                </div>
                <div>
                  <h3 className="font-heading text-h4 font-semibold text-foreground">
                    Visi
                  </h3>
                  <p className="mt-1 text-body text-muted-foreground">
                    Menjadi klinik home care terdepan di Bukittinggi yang memberikan layanan kesehatan
                    profesional, terjangkau, dan berpusat pada pasien.
                  </p>
                </div>
                <div>
                  <h3 className="font-heading text-h4 font-semibold text-foreground">
                    Misi
                  </h3>
                  <p className="mt-1 text-body text-muted-foreground">
                    Memberikan layanan kesehatan berkualitas tinggi langsung di rumah pasien, didukung
                    oleh tenaga medis bersertifikat dan peralatan medis modern yang memenuhi standar
                    nasional.
                  </p>
                </div>
              </div>
            </div>

            {/* Kanan — Foto */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-lg h-64 md:h-96">
                <Image
                  src="/images/clinic/clinic-exterior.svg"
                  alt="Gedung Klinik Care One Medisline"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white shadow-md md:-bottom-6 md:-left-6 md:text-base">
                Berdiri Sejak 2020
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Tim Dokter & Perawat */}
      <section className="bg-background-alt py-16 md:py-24">
        <div className="container">
          <SectionHeader
            badge="Tim Kami"
            title="Dokter & Perawat Profesional"
            subtitle="Tim medis kami terdiri dari dokter dan perawat bersertifikat yang berpengalaman dalam memberikan pelayanan kesehatan terbaik."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.id}
                className="rounded-xl bg-card p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md border border-border"
              >
                <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border-4 border-primary/20">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <h3 className="mt-4 font-heading text-h4 font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-small font-medium text-primary">
                  {member.role}
                </p>
                <p className="text-small text-muted-foreground">
                  {member.specialization}
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {member.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-block rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Legalitas & Sertifikasi */}
      <section className="bg-background-alt py-16 md:py-24">
        <div className="container">
          <SectionHeader
            badge="Legalitas"
            title="Izin & Sertifikasi"
            subtitle="Klinik kami sepenuhnya legal dan memenuhi seluruh persyaratan regulasi kesehatan di Indonesia."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEGAL_DOCUMENTS.map((doc) => (
              <div
                key={doc.title}
                className="rounded-xl bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md border border-border"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                  <doc.icon className="h-6 w-6 text-success" />
                </div>
                <h3 className="mt-4 font-heading text-h4 font-semibold text-foreground">
                  {doc.title}
                </h3>
                <p className="mt-2 text-body text-muted-foreground">
                  {doc.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — CTA */}
      <section className="bg-background py-16 md:py-20">
        <div className="container text-center">
          <h2 className="font-heading text-h2 font-semibold text-foreground">
            Percayakan Kesehatan Anda ke Kami
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-body text-muted-foreground">
            Hubungi kami sekarang untuk konsultasi atau booking layanan kesehatan langsung ke rumah Anda.
          </p>
          <Link
            href="/booking"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-button font-semibold text-primary-foreground shadow-md transition-all duration-200 hover:bg-primary/90 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Booking Sekarang
          </Link>
        </div>
      </section>
    </main>
  );
}
