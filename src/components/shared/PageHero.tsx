"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  badge?: string;
}

export function PageHero({ title, description, breadcrumbs, badge }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-primary to-teal-800 pt-32 pb-24 text-white">
      {/* Texture and Depth Overlays */}
      <div className="absolute inset-0 bg-[url('/images/pattern-diagonal.svg')] bg-repeat opacity-[0.03]" />
      
      {/* Animated Blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 h-[500px] w-[500px] rounded-full bg-accent/20 blur-3xl animate-float" aria-hidden="true" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl animate-float" aria-hidden="true" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          
          {/* Breadcrumbs */}
          <motion.nav 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-8 text-sm font-medium text-teal-100"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" />
              <span className="sr-only">Beranda</span>
            </Link>
            
            {breadcrumbs.map((item, index) => (
              <div key={item.label} className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-teal-300" />
                {item.href ? (
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-white">{item.label}</span>
                )}
              </div>
            ))}
          </motion.nav>

          {/* Badge */}
          {badge && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-800/50 px-4 py-1.5 text-sm font-semibold text-teal-100 shadow-sm backdrop-blur-sm"
            >
              {badge}
            </motion.div>
          )}

          {/* Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6"
          >
            {title}
          </motion.h1>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-teal-100/90 leading-relaxed max-w-2xl"
          >
            {description}
          </motion.p>
        </div>
      </div>

      {/* Decorative Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-0">
        <svg
          className="relative block w-full h-[60px] md:h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118,137.36,120.3,203.4,107.14,242.66,99.3,283.47,75.9,321.39,56.44Z"
            className="fill-white"
          ></path>
        </svg>
      </div>
    </section>
  );
}
