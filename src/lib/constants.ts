/**
 * Application constants
 */

// WhatsApp configuration
export const WA_PHONE_NUMBER = "62811666584";
export const WA_BASE_URL = `https://wa.me/${WA_PHONE_NUMBER}`;

// Clinic information
export const CLINIC_INFO = {
  name: "Klinik Care One Medisline",
  shortName: "Care One Medisline",
  address: "Jalan Moh. Syafei Stasiun, Tarok Dipo, Kecamatan Guguk Panjang, Bukittinggi",
  phone: WA_PHONE_NUMBER,
  phoneDisplay: "0811 666 584",
  email: "info@careonemedisline.id",
  hours: {
    weekday: "08:00 - 20:00 WIB",
    weekend: "08:00 - 17:00 WIB",
    emergency: "24 Jam",
  },
  coordinates: {
    lat: -0.3056,
    lng: 100.3693,
  },
} as const;

// Navigation links
export const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  {
    id: "layanan",
    label: "Layanan",
    href: "/#layanan",
    children: [
      { label: "Home Care", href: "/layanan/home-care" },
      { label: "Hospital Care", href: "/layanan/hospital-care" },
      { label: "Emergency Caregiver", href: "/layanan/emergency-caregiver" },
      { label: "Paket Khitan", href: "/layanan/paket-khitan" },
      { label: "Infus Vitamin", href: "/layanan/infus-vitamin" },
    ],
  },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Blog", href: "/blog" },
  { label: "Kontak", href: "/kontak" },
] as const;

// Footer links
export const FOOTER_LINKS = {
  quickLinks: [
    { label: "Beranda", href: "/" },
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "Blog", href: "/blog" },
    { label: "Kontak", href: "/kontak" },
    { label: "Booking", href: "/booking" },
  ],
  services: [
    { label: "Home Care", href: "/layanan/home-care" },
    { label: "Hospital Care", href: "/layanan/hospital-care" },
    { label: "Emergency Caregiver", href: "/layanan/emergency-caregiver" },
    { label: "Paket Khitan", href: "/layanan/paket-khitan" },
    { label: "Infus Vitamin", href: "/layanan/infus-vitamin" },
  ],
} as const;

// Valid service slugs
export const SERVICE_SLUGS = [
  "home-care",
  "hospital-care",
  "emergency-caregiver",
  "paket-khitan",
  "infus-vitamin",
] as const;

// Analytics events
export const ANALYTICS_EVENTS = [
  "wa_click",
  "booking_start",
  "booking_submit",
  "phone_click",
  "service_view",
  "blog_read",
] as const;
