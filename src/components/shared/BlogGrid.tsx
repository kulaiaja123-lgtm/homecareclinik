"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";

import { blogPosts } from "@/content/blog";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function BlogGrid() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
    >
      {blogPosts.map((post) => (
        <motion.article
          key={post.slug}
          variants={fadeInUp}
          className={cn(
            "group flex flex-col overflow-hidden rounded-xl bg-card shadow-sm",
            "transition-all duration-300",
            "hover:shadow-md hover:-translate-y-1",
          )}
        >
          {/* Thumbnail */}
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col p-5">
            {/* Badge kategori */}
            <span className="w-fit rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-amber-700">
              {post.category}
            </span>

            {/* Judul */}
            <h2 className="mt-3 line-clamp-2 font-heading text-h3 font-semibold text-foreground">
              {post.title}
            </h2>

            {/* Excerpt */}
            <p className="mt-2 line-clamp-3 text-body text-muted-foreground">
              {post.excerpt}
            </p>

            {/* Meta: tanggal + reading time */}
            <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {formatDate(post.publishDate)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTime} min baca
              </span>
            </div>

            {/* Link */}
            <div className="mt-auto pt-4">
              <Link
                href={`/blog/${post.slug}`}
                className={cn(
                  "inline-flex items-center gap-1 text-sm font-medium text-primary",
                  "transition-all duration-300",
                  "hover:gap-2",
                )}
              >
                Baca Selengkapnya
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
