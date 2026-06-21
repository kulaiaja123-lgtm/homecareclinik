/**
 * Contact repository — MVP: no database, logging only
 * Phase 2: Replace with Prisma queries
 */
class ContactRepository {
  async create(data: { nama: string; email: string; pesan: string; source?: string }) {
    // MVP: Return mock record (Phase 2: Prisma create)
    return { id: `ct_${Date.now()}`, ...data, createdAt: new Date().toISOString() };
  }
}

export const contactRepository = new ContactRepository();
