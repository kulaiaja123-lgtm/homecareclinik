import type { Metadata } from "next";
import Link from "next/link";
import {
  Home,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  Loader2,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PageHero } from "@/components/shared/PageHero";
import ContactClient from "./ContactClient";
import { CLINIC_INFO, WA_BASE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kontak Kami | Care One Medisline",
  description:
    "Hubungi Klinik Care One Medisline — alamat, telepon, WhatsApp, email, dan form kontak di Bukittinggi.",
};

const OPERATIONAL_HOURS = [
  { day: "Senin - Jumat", hours: CLINIC_INFO.hours.weekday },
  { day: "Sabtu - Minggu", hours: CLINIC_INFO.hours.weekend },
  { day: "Emergency", hours: CLINIC_INFO.hours.emergency, highlight: true },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Section 1 — Page Hero */}
      <PageHero
        title="Hubungi Kami"
        description="Kami siap membantu Anda. Hubungi kami melalui telepon, WhatsApp, atau kunjungi klinik kami langsung di Bukittinggi."
        badge="Kontak Kami"
        breadcrumbs={[{ label: "Kontak Kami" }]}
      />

      {/* Section 2 — Info Kontak: Maps + Info Cards */}
      <section className="bg-background py-16 md:py-24">
        <div className="container">
          <SectionHeader
            badge="Lokasi & Kontak"
            title="Informasi Kontak Kami"
            subtitle="Temukan lokasi klinik kami atau hubungi melalui salah satu saluran di bawah ini."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Kiri — Google Maps */}
            <div className="overflow-hidden rounded-xl shadow-sm border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.3!2d100.3693!3d-0.3056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd35f1b1b1b1b1b%3A0x1234567890abcdef!2sJl.%20Moh.%20Syafei%2C%20Tarok%20Dipo%2C%20Kec.%20Guguk%20Panjang%2C%20Kota%20Bukittinggi%2C%20Sumatera%20Barat!5e0!3m2!1sid!2sid!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Klinik Care One Medisline"
                className="h-[400px] w-full rounded-xl"
              />
            </div>

            {/* Kanan — Info Cards */}
            <div className="space-y-4">
              {/* Alamat */}
              <div className="rounded-xl bg-card p-6 shadow-sm border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-h4 font-semibold text-foreground">
                      Alamat
                    </h3>
                    <p className="mt-1 text-body text-muted-foreground">
                      {CLINIC_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Telepon */}
              <div className="rounded-xl bg-card p-6 shadow-sm border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-h4 font-semibold text-foreground">
                      Telepon
                    </h3>
                    <a
                      href={`tel:+${CLINIC_INFO.phone}`}
                      className="mt-1 inline-flex items-center gap-1.5 text-body text-primary transition-colors hover:underline"
                    >
                      <Phone className="h-4 w-4" />
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="rounded-xl bg-card p-6 shadow-sm border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-whatsapp/10">
                    <MessageSquare className="h-6 w-6 text-whatsapp" />
                  </div>
                  <div>
                    <h3 className="font-heading text-h4 font-semibold text-foreground">
                      WhatsApp
                    </h3>
                    <a
                      href={WA_BASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-body text-whatsapp transition-colors hover:underline"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Chat via WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="rounded-xl bg-card p-6 shadow-sm border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-h4 font-semibold text-foreground">
                      Email
                    </h3>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="mt-1 inline-flex items-center gap-1.5 text-body text-primary transition-colors hover:underline"
                    >
                      <Mail className="h-4 w-4" />
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Jam Operasional */}
              <div className="rounded-xl bg-card p-6 shadow-sm border border-border">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-h4 font-semibold text-foreground">
                      Jam Operasional
                    </h3>
                    <div className="mt-3 space-y-2">
                      {OPERATIONAL_HOURS.map((item) => (
                        <div
                          key={item.day}
                          className="flex items-center justify-between text-body"
                        >
                          <span className="text-muted-foreground">{item.day}</span>
                          <span
                            className={
                              item.highlight
                                ? "font-semibold text-success"
                                : "font-medium text-foreground"
                            }
                          >
                            {item.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Form Kontak */}
      <section className="bg-background-alt py-16 md:py-24">
        <div className="container">
          <SectionHeader
            badge="Kirim Pesan"
            title="Formulir Kontak"
            subtitle="Kirim pesan kepada kami dan kami akan merespons secepat mungkin melalui WhatsApp."
          />

          <ContactClient />
        </div>
      </section>
    </main>
  );
}
