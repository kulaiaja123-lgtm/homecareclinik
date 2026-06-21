import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with clsx
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format number to IDR currency display
 * @example formatIDR(150000) => "Rp 150.000"
 */
export function formatIDR(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

/**
 * Format phone number for display
 * @example formatPhone("62811666584") => "0811 666 584"
 */
export function formatPhone(phone: string): string {
  const local = phone.startsWith("62") ? "0" + phone.slice(2) : phone;
  return local.replace(/(\d{4})(\d{3})(\d{3,4})/, "$1 $2 $3");
}
