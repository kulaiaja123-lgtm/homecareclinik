import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://careonemedisline.id"),
  title: {
    default: "Klinik Care One Medisline — Home Care Profesional Bukittinggi",
    template: "%s | Klinik Care One Medisline",
  },
  description:
    "Klinik home care profesional di Bukittinggi. Layanan home care, hospital care, emergency caregiver, paket khitan, dan infus vitamin.",
  keywords: [
    "home care bukittinggi",
    "perawatan rumah bukittinggi",
    "caregiver bukittinggi",
    "khitan bukittinggi",
    "infus vitamin bukittinggi",
  ],
  authors: [{ name: "Klinik Care One Medisline" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Klinik Care One Medisline",
    title: "Klinik Care One Medisline — Home Care Profesional Bukittinggi",
    description:
      "Klinik home care profesional di Bukittinggi. Layanan home care, hospital care, emergency caregiver, paket khitan, dan infus vitamin.",
    images: ["/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              "name": "Klinik Care One Medisline",
              "image": "https://careonemedisline.id/og-default.jpg",
              "url": "https://careonemedisline.id",
              "telephone": "+62811666584",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Jl. Moh. Syafei, Tarok Dipo, Kec. Guguk Panjang",
                "addressLocality": "Bukittinggi",
                "addressRegion": "Sumatera Barat",
                "postalCode": "24711",
                "addressCountry": "ID",
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -0.3056,
                "longitude": 100.3693,
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                  ],
                  "opens": "08:00",
                  "closes": "20:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Saturday",
                    "Sunday",
                  ],
                  "opens": "09:00",
                  "closes": "17:00",
                },
              ],
              "description": "Klinik home care profesional di Bukittinggi. Layanan home care, hospital care, emergency caregiver, paket khitan, dan infus vitamin.",
            }),
          }}
        />

        <Navbar />
        <main>{children}</main>
        {/* Footer */}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
