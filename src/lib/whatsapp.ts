import { WA_BASE_URL } from "./constants";
import type { BookingFormData } from "./validations";

/**
 * Generate WhatsApp booking URL with pre-filled message
 */
export function generateBookingURL(data: BookingFormData): string {
  const message = `Halo Care One Medisline, saya ingin booking ${data.layanan} untuk tanggal ${data.tanggal}. Nama: ${data.nama}. Terima kasih.`;
  return `${WA_BASE_URL}?text=${encodeURIComponent(message)}`;
}

/**
 * Generate WhatsApp emergency URL
 */
export function generateEmergencyURL(): string {
  return `${WA_BASE_URL}?text=${encodeURIComponent(
    "Halo Care One Medisline, saya butuh emergency caregiver. Mohon info segera."
  )}`;
}

/**
 * Open WhatsApp URL in new tab with fallback
 */
export function openWhatsApp(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}
