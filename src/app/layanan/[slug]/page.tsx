import { services, getServiceBySlug } from "@/content/services";
import { SERVICE_SLUGS, WA_BASE_URL } from "@/lib/constants";
import { formatIDR } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  HeartPulse,
  Building2,
  Siren,
  Baby,
  Syringe,
  CheckCircle2,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

import { ServiceFAQ } from "@/components/shared/ServiceFAQ";

const ICON_MAP: Record<string, LucideIcon> = {
  HeartPulse,
  Building2,
  Siren,
  Baby,
  Syringe,
};

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.featuredImage],
    },
  };
}

function generateWAURL(serviceTitle: string, packageName: string): string {
  const message = `Halo Care One Medisline, saya tertarik dengan paket "${packageName}" dari layanan ${serviceTitle}. Bisa info lebih lanjut?`;
  return `${WA_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const ServiceIcon = ICON_MAP[service.icon];

  return (
    <div className="min-h-screen">
      {/* Section 1 — Page Hero */}
      <section className="relative overflow-hidden bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('/images/pattern-diagonal.svg')] bg-repeat opacity-10" />
        <div className="container relative z-10 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 md:h-24 md:w-24">
            {ServiceIcon && (
              <ServiceIcon className="h-10 w-10 text-white md:h-12 md:w-12" aria-hidden="true" />
            )}
          </div>
          <h1 className="mt-6 font-heading text-h1 font-bold text-white">
            {service.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-body text-white/80">
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="bg-background py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Section 2 — Scope Layanan */}
              <div>
                <h2 className="font-heading text-h2 font-semibold text-foreground">
                  Scope Layanan
                </h2>
                <p className="mt-2 text-body text-muted-foreground">
                  Berikut cakupan layanan yang kami sediakan untuk {service.title}.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.scope.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-xl bg-background-alt p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-body text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 3 — Tabel Harga */}
              <div>
                <h2 className="font-heading text-h2 font-semibold text-foreground">
                  Pilihan Paket & Harga
                </h2>
                <p className="mt-2 text-body text-muted-foreground">
                  Pilih paket layanan yang sesuai dengan kebutuhan Anda.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {service.pricing.map((pkg, index) => (
                    <div
                      key={index}
                      className="relative flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:shadow-md"
                    >
                      {pkg.popular && (
                        <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                          Populer
                        </span>
                      )}
                      <h3 className="font-heading text-h4 font-semibold text-foreground">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 flex-1 text-small text-muted-foreground">
                        {pkg.description}
                      </p>
                      <div className="mt-4">
                        <p className="text-h3 font-bold text-primary">
                          {formatIDR(pkg.price)}
                        </p>
                        <p className="text-small text-muted-foreground">/ paket</p>
                      </div>
                      <a
                        href={generateWAURL(service.title, pkg.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex w-full items-center justify-center rounded-lg border-2 border-primary bg-transparent px-4 py-3 text-button font-medium text-primary transition-colors duration-200 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        Pesan Paket Ini
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 4 — Cara Pesan */}
              <div>
                <h2 className="font-heading text-h2 font-semibold text-foreground">
                  Cara Pesan
                </h2>
                <p className="mt-2 text-body text-muted-foreground">
                  Ikuti langkah berikut untuk memesan layanan {service.title}.
                </p>
                <div className="mt-8 space-y-6">
                  {service.howToOrder.map((step, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-button font-bold text-primary-foreground">
                        {index + 1}
                      </div>
                      <div className="flex-1 pt-2">
                        <p className="text-body text-foreground">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 5 — FAQ */}
              {service.faq && service.faq.length > 0 && (
                <div>
                  <h2 className="font-heading text-h2 font-semibold text-foreground">
                    Pertanyaan Umum
                  </h2>
                  <p className="mt-2 text-body text-muted-foreground">
                    Temukan jawaban atas pertanyaan yang sering diajukan tentang layanan kami.
                  </p>
                  <div className="mt-8">
                    <ServiceFAQ items={service.faq} />
                  </div>
                </div>
              )}
            </div>

            {/* Sticky CTA Sidebar (desktop) */}
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-heading text-h4 font-semibold text-foreground">
                    Butuh Konsultasi?
                  </h3>
                  <p className="mt-2 text-small text-muted-foreground">
                    Hubungi kami untuk konsultasi gratis sebelum memesan layanan.
                  </p>
                  <a
                    href={generateWAURL(service.title, "Konsultasi")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-button font-semibold text-primary-foreground shadow-md transition-all duration-200 hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    Booking Sekarang
                  </a>
                  <p className="mt-3 text-center text-small text-muted-foreground">
                    atau hubungi langsung
                  </p>
                  <a
                    href="tel:+62811666584"
                    className="mt-2 inline-flex w-full items-center justify-center rounded-lg border border-border bg-background px-6 py-3 text-button font-medium text-foreground transition-colors duration-200 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    0811 666 584
                  </a>
                </div>

                {/* Related Services */}
                <div className="mt-6 rounded-xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-heading text-h4 font-semibold text-foreground">
                    Layanan Lainnya
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {services
                      .filter((s) => s.slug !== service.slug)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/layanan/${s.slug}`}
                            className="flex items-center gap-2 text-body text-muted-foreground transition-colors duration-200 hover:text-primary"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary/40" aria-hidden="true" />
                            {s.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile CTA */}
      <section className="bg-background-alt py-12 md:hidden">
        <div className="container text-center">
          <h2 className="font-heading text-h3 font-semibold text-foreground">
            Siap untuk Memesan?
          </h2>
          <a
            href={generateWAURL(service.title, "")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-button font-semibold text-primary-foreground shadow-md transition-all duration-200 hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
            Booking Sekarang
          </a>
        </div>
      </section>
    </div>
  );
}
