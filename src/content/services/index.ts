import type { Service } from "@/types/service";
import { homeCare } from "./home-care";
import { hospitalCare } from "./hospital-care";
import { emergencyCaregiver } from "./emergency-caregiver";
import { paketKhitan } from "./paket-khitan";
import { infusVitamin } from "./infus-vitamin";

export const services: Service[] = [
  homeCare,
  hospitalCare,
  emergencyCaregiver,
  paketKhitan,
  infusVitamin,
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
