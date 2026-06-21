import { HeroSection } from "@/components/sections/HeroSection";
import { StatisticsSection } from "@/components/sections/StatisticsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { USPSection } from "@/components/sections/USPSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { CTABannerSection } from "@/components/sections/CTABannerSection";
import { AboutPreviewSection } from "@/components/sections/AboutPreviewSection";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StatisticsSection />
      <ServicesSection />
      <USPSection />
      <TestimonialsSection />
      <CTABannerSection />
      <AboutPreviewSection />
    </main>
  );
}
