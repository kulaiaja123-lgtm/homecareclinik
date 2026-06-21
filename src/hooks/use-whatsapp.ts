"use client";

import { useCallback } from "react";
import { generateBookingURL, generateEmergencyURL, openWhatsApp } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import type { BookingFormData } from "@/lib/validations";

/**
 * Hook for WhatsApp integration with analytics tracking
 */
export function useWhatsApp() {
  const openBooking = useCallback((data: BookingFormData) => {
    trackEvent("booking_submit", { service: data.layanan });
    const url = generateBookingURL(data);
    openWhatsApp(url);
  }, []);

  const openEmergency = useCallback(() => {
    trackEvent("wa_click", { source: "emergency" });
    const url = generateEmergencyURL();
    openWhatsApp(url);
  }, []);

  const openChat = useCallback((source: string) => {
    trackEvent("wa_click", { source });
    openWhatsApp(generateEmergencyURL());
  }, []);

  return { openBooking, openEmergency, openChat };
}
