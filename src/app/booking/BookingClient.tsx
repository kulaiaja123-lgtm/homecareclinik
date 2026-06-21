 "use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Home,
  ChevronRight,
  CalendarDays,
  ClipboardList,
  MessageSquare,
} from "lucide-react";
import { bookingSchema, type BookingFormData } from "@/lib/validations";
import { SERVICE_SLUGS } from "@/lib/constants";
import { generateBookingURL, openWhatsApp } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

const SERVICE_LABELS: Record<(typeof SERVICE_SLUGS)[number], string> = {
  "home-care": "Home Care",
  "hospital-care": "Hospital Care",
  "emergency-caregiver": "Emergency Caregiver",
  "paket-khitan": "Paket Khitan",
  "infus-vitamin": "Infus Vitamin",
};

function getMinDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  const [year, month, day] = dateStr.split("-");
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BookingClient() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      layanan: "",
      tanggal: "",
      nama: "",
      nomorHp: "",
    },
  });

  const watchLayanan = watch("layanan");
  const watchTanggal = watch("tanggal");
  const watchNama = watch("nama");

  const previewLayanan = watchLayanan
    ? SERVICE_LABELS[watchLayanan as (typeof SERVICE_SLUGS)[number]]
    : "—";
  const previewTanggal = watchTanggal ? formatDate(watchTanggal) : "—";
  const previewNama = watchNama || "—";

  const onSubmit = (data: BookingFormData) => {
    trackEvent("booking_submit", { service: data.layanan });
    const url = generateBookingURL(data);
    openWhatsApp(url);
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('/images/pattern-diagonal.svg')] bg-repeat opacity-10" />
        <div className="container relative z-10 text-center">
          <nav className="mb-6 flex items-center justify-center gap-2 text-sm text-white/70">
            <Home className="h-3.5 w-3.5" />
            <span>Beranda</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">Booking</span>
          </nav>
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white">
            Booking Layanan
          </span>
          <h1 className="mt-4 font-heading text-h1 font-bold text-white">
            Booking Sekarang
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-body text-white/80">
            Pilih layanan, tentukan jadwal, dan booking langsung via WhatsApp.
            Kami akan segera mengonfirmasi pesanan Anda.
          </p>
        </div>
      </section>

      <section className="bg-background-alt py-16 md:py-24">
        <div className="container">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto max-w-2xl space-y-6 rounded-xl bg-card p-8 shadow-sm border border-border"
          >
            {submitted && (
              <div className="rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-body text-success">
                Pesan terkirim! Terima kasih telah booking.
              </div>
            )}

            <div>
              <label
                htmlFor="layanan-select"
                className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <ClipboardList className="h-4 w-4 text-primary" />
                Pilih Layanan <span className="text-destructive">*</span>
              </label>
              <select
                id="layanan-select"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-body text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                {...register("layanan")}
              >
                <option value="">— Pilih Layanan —</option>
                {SERVICE_SLUGS.map((slug) => (
                  <option key={slug} value={slug}>
                    {SERVICE_LABELS[slug]}
                  </option>
                ))}
              </select>
              {errors.layanan && (
                <p className="mt-1.5 text-sm text-destructive">
                  {errors.layanan.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="tanggal"
                className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <CalendarDays className="h-4 w-4 text-primary" />
                Tanggal <span className="text-destructive">*</span>
              </label>
              <input
                id="tanggal"
                type="date"
                min={getMinDate()}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-body text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                {...register("tanggal")}
              />
              {errors.tanggal && (
                <p className="mt-1.5 text-sm text-destructive">
                  {errors.tanggal.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="nama"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Nama Lengkap <span className="text-destructive">*</span>
              </label>
              <input
                id="nama"
                type="text"
                placeholder="Masukkan nama lengkap"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-body text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                {...register("nama")}
              />
              {errors.nama && (
                <p className="mt-1.5 text-sm text-destructive">
                  {errors.nama.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="nomorHp"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Nomor HP <span className="text-destructive">*</span>
              </label>
              <input
                id="nomorHp"
                type="tel"
                placeholder="08xxxxxxxxxx"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-body text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                {...register("nomorHp")}
              />
              {errors.nomorHp ? (
                <p className="mt-1.5 text-sm text-destructive">
                  {errors.nomorHp.message}
                </p>
              ) : (
                <p className="mt-1.5 text-small text-muted-foreground">
                  Format: 08xxxxxxxxxx
                </p>
              )}
            </div>

            <div className="rounded-lg bg-background p-4 border border-border">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
                <MessageSquare className="h-4 w-4 text-whatsapp" />
                Preview Pesan WhatsApp
              </div>
              <p className="whitespace-pre-line text-small text-muted-foreground leading-relaxed">
                {`Halo Care One Medisline, saya ingin booking ${previewLayanan} untuk tanggal ${previewTanggal}. Nama: ${previewNama}. Terima kasih.`}
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-8 py-4 text-button font-semibold text-white shadow-md transition-all duration-200 hover:bg-whatsapp/90 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                "Mengirim..."
              ) : (
                <>
                  <span aria-hidden="true">??</span>
                  Kirim via WhatsApp
                </>
              )}
            </button>

            <p className="text-center text-small text-muted-foreground">
              Anda akan diarahkan ke WhatsApp untuk mengirim pesan booking.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}


