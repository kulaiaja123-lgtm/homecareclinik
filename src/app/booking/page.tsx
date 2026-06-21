import type { Metadata } from "next";
import BookingClient from "./BookingClient";

export const metadata: Metadata = {
  title: "Booking Layanan | Care One Medisline",
  description:
    "Booking layanan Care One Medisline — Home Care, Hospital Care, Emergency Caregiver, Paket Khitan, dan Infus Vitamin via WhatsApp.",
};

export default function BookingPage() {
  return <BookingClient />;
}

