"use client";

import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { Users, Star, Clock, MapPin } from 'lucide-react';

interface StatItem {
  value: number;
  label: string;
  suffix: string;
  icon: React.ElementType;
}

const stats: StatItem[] = [
  { value: 500, label: 'Pasien Terlayani', suffix: '+', icon: Users },
  { value: 5, label: 'Layanan Unggulan', suffix: '', icon: Star },
  { value: 24, label: 'Siap Melayani', suffix: '/7', icon: Clock },
  { value: 1, label: 'Klinik Fisik di Bukittinggi', suffix: '', icon: MapPin },
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });
  const displayValue = useTransform(springValue, (latest) => Math.round(latest).toLocaleString('id-ID'));

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <motion.span>{displayValue}</motion.span>
      <span>{suffix}</span>
    </span>
  );
};

export const StatisticsSection = () => {
  return (
    <section id="statistik" className="relative bg-teal-900 py-16 lg:py-20 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(20,184,166,0.15)_0%,transparent_60%)]" />
      <div className="absolute top-0 right-0 h-64 w-64 bg-teal-400/10 rounded-full blur-3xl" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group relative overflow-hidden rounded-2xl bg-white/10 p-8 text-center ring-1 ring-white/20 transition-all duration-300 hover:bg-white/15 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 backdrop-blur-sm"
            >
              {/* Large faded icon in background */}
              <div className="absolute -right-4 -top-4 opacity-5 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-10">
                <stat.icon className="h-32 w-32 text-white" />
              </div>
              
              <div className="mb-6 flex justify-center relative">
                <div className="rounded-full bg-gradient-to-br from-primary/80 to-accent/80 p-4 ring-1 ring-white/20 shadow-lg">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              
              <div className="font-heading text-6xl font-extrabold mb-3 text-white tracking-tight relative z-10">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              
              <div className="text-base font-medium text-teal-50 relative z-10">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatisticsSection;
