import { ANALYTICS_EVENTS } from "./constants";

type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Track a GA4 analytics event
 */
export function trackEvent(event: AnalyticsEvent, params?: Record<string, string>): void {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", event, params);
  }
}
