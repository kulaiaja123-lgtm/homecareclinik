"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/content/testimonials";
import TestimonialCard from "@/components/shared/TestimonialCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { Star } from "lucide-react";

const TestimonialsSection = () => {
  return (
    <section className="scroll-mt-20 py-20 lg:py-32 bg-gradient-to-br from-teal-100/60 via-white to-teal-50/80 relative overflow-hidden" id="testimonials">
      {/* Large Quotation Mark */}
      <div className="absolute top-10 right-10 text-[20rem] font-serif leading-none text-slate-900/5 select-none rotate-12" aria-hidden="true">&rdquo;</div>

      {/* Decorative blobs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -ml-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-float" aria-hidden="true" style={{ animationDuration: '9s' }} />
      <div className="absolute bottom-0 right-0 translate-y-1/3 translate-x-1/3 h-96 w-96 rounded-full bg-accent/5 blur-3xl" aria-hidden="true" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <SectionHeader
            title="Cerita Pasien Kami"
            subtitle="Kepercayaan Anda adalah prioritas kami. Lihat pengalaman mereka yang telah menggunakan layanan Care One Medisline."
          />
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white shadow-sm border border-slate-100 text-sm font-medium text-slate-600"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-slate-900">5.0 dari 5</span>
            <span className="opacity-30">|</span>
            <span>Lebih dari 50+ ulasan positif</span>
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={fadeInUp} className="h-full">
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
