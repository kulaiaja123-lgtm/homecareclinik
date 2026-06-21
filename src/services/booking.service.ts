import { logger } from "@/lib/api/logger";
import { generateBookingURL } from "@/lib/whatsapp";

/**
 * Booking service — business logic for booking + WA redirect
 */
class BookingService {
  async create(data: { layanan: string; tanggal: string; nama: string; nomorHp: string; source?: string }) {
    // TODO: Validate service slug
    // TODO: Validate date (not past, ≤90 days)
    // TODO: Log booking attempt
    const whatsappUrl = generateBookingURL(data as Parameters<typeof generateBookingURL>[0]);
    logger.info({ service: data.layanan }, "Booking created");
    return { id: `bk_${Date.now()}`, whatsappUrl, message: "Data booking tercatat." };
  }
}

export const bookingService = new BookingService();
