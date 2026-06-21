/**
 * Booking repository — MVP: no database, logging only
 * Phase 2: Replace with Prisma queries
 */
class BookingRepository {
  async create(data: { layanan: string; tanggal: string; nama: string; nomorHp: string; source?: string }) {
    return { id: `bk_${Date.now()}`, ...data, createdAt: new Date().toISOString() };
  }
}

export const bookingRepository = new BookingRepository();
