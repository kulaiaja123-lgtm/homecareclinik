"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Loader2 } from "lucide-react";
import { contactSchema, type ContactFormData } from "@/lib/validations";
import { WA_BASE_URL } from "@/lib/constants";

export default function ContactClient() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    setIsSubmitting(true);
    const message = `Halo, saya ${data.nama} ingin menghubungi klinik. ${data.pesan}`;
    const encodedMessage = encodeURIComponent(message);
    const url = `${WA_BASE_URL}?text=${encodedMessage}`;
    window.open(url, "_blank");
    setTimeout(() => setIsSubmitting(false), 1000);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto mt-12 max-w-2xl space-y-6 rounded-xl bg-card p-8 shadow-sm border border-border"
    >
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
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Email <span className="text-destructive">*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="Masukkan alamat email"
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-body text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1.5 text-sm text-destructive">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="pesan"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Pesan <span className="text-destructive">*</span>
        </label>
        <textarea
          id="pesan"
          rows={5}
          placeholder="Tuliskan pesan Anda di sini..."
          className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-body text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          {...register("pesan")}
        />
        {errors.pesan && (
          <p className="mt-1.5 text-sm text-destructive">
            {errors.pesan.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-button font-semibold text-primary-foreground shadow-md transition-all duration-200 hover:bg-primary/90 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Mengirim...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            Kirim via WhatsApp
          </>
        )}
      </button>

      <p className="text-center text-small text-muted-foreground">
        Pesan akan dikirim langsung ke WhatsApp kami.
      </p>
    </form>
  );
}
