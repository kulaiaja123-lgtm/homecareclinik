import { logger } from "@/lib/api/logger";
import { ANALYTICS_EVENTS } from "@/lib/constants";

type ValidEvent = (typeof ANALYTICS_EVENTS)[number];

/**
 * Analytics service — event tracking persistence
 */
class AnalyticsService {
  async recordEvents(events: Array<{ event: string; properties?: Record<string, string>; pageUrl?: string }>) {
    // TODO: Validate event names against ANALYTICS_EVENTS
    // TODO: Log events with context
    const valid = events.filter((e) =>
      (ANALYTICS_EVENTS as readonly string[]).includes(e.event)
    );
    logger.info({ count: valid.length }, "Analytics events recorded");
    return { received: valid.length, message: "Events recorded" };
  }
}

export const analyticsService = new AnalyticsService();
