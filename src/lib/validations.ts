import { z } from "zod";

/**
 * Booking form validation schema
 */
export const bookingSchema = z.object({
  layanan: z.string().min(1, "Pilih layanan"),
  tanggal: z.string().min(1, "Pilih tanggal"),
  nama: z.string().min(2, "Nama minimal 2 karakter"),
  nomorHp: z.string().regex(/^08\d{8,12}$/, "Format nomor: 08xxxxxxxxx"),
});

/**
 * Contact form validation schema
 */
export const contactSchema = z.object({
  nama: z
    .string()
    .min(2, "Nama minimal 2 karakter")
    .max(100, "Nama maksimal 100 karakter")
    .regex(/^[a-zA-Z\s]+$/, "Nama hanya boleh huruf"),
  email: z.string().email("Format email tidak valid"),
  pesan: z
    .string()
    .min(10, "Pesan minimal 10 karakter")
    .max(5000, "Pesan maksimal 5000 karakter"),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
