/**
 * Analytics repository — MVP: logging only
 * Phase 2: Replace with database persistence
 */
class AnalyticsRepository {
  async createMany(events: Array<{ event: string; properties?: Record<string, string>; pageUrl?: string }>) {
    // MVP: Events are logged via Pino logger only
    return { count: events.length };
  }
}

export const analyticsRepository = new AnalyticsRepository();
