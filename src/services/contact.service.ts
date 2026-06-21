import { logger } from "@/lib/api/logger";

/**
 * Contact service — business logic for contact form submissions
 */
class ContactService {
  async submit(data: { nama: string; email: string; pesan: string; source?: string }) {
    // TODO: Business rule validation
    // TODO: Duplicate check (email + pesan hash within 60s)
    // TODO: Log submission
    // TODO: Send admin email notification (non-blocking)
    logger.info({ name: data.nama }, "Contact submitted");
    return { id: `ct_${Date.now()}`, message: "Pesan berhasil dikirim." };
  }
}

export const contactService = new ContactService();
