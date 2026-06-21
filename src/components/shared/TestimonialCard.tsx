"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div
      className={cn(
        "group relative text-slate-800 p-8 rounded-3xl flex flex-col h-full",
        "bg-white/95 backdrop-blur-md border border-teal-200/60",
        "shadow-[0_4px_24px_rgba(13,148,136,0.10)]",
        "transition-all duration-300",
        "hover:bg-white hover:shadow-[0_8px_32px_rgba(13,148,136,0.20)] hover:-translate-y-1.5 hover:border-teal-300/80",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
      )}
    >
      <div className="absolute -top-4 -right-4 text-teal-50 opacity-50 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
        <Quote className="w-32 h-32" fill="currentColor" />
      </div>

      <div className="relative z-10 flex items-start justify-between mb-6">
        <div className="flex gap-1.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${i < testimonial.rating ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}`}
            />
          ))}
        </div>
      </div>

      <blockquote className="relative z-10 text-lg italic text-slate-600 mb-8 flex-grow leading-relaxed">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className="relative z-10 flex items-center gap-4 mt-auto border-t border-slate-100 pt-6">
        {testimonial.image ? (
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white shadow-sm relative">
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-100 to-teal-50 text-primary flex items-center justify-center font-bold text-lg ring-2 ring-white shadow-sm">
            {testimonial.initials}
          </div>
        )}
        <div>
          <div className="font-bold text-base text-slate-900">{testimonial.name}</div>
          <div className="text-sm font-medium text-slate-500">{testimonial.city}</div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
