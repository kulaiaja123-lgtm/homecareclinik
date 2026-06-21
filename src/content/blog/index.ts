import type { BlogPost } from "@/types/blog";

import { manfaatHomeCareLansiaBukittinggi } from "./posts/artikel-manfaat-home-care-lansia-bukittinggi";
import { panduanKhitanAnakPersiapanPerawatan } from "./posts/artikel-panduan-khitan-anak-persiapan-perawatan";
import { infusVitaminManfaatDanJenis } from "./posts/artikel-infus-vitamin-manfaat-dan-jenis";

// Blog post metadata registry
export const blogPosts: BlogPost[] = [
  manfaatHomeCareLansiaBukittinggi,
  panduanKhitanAnakPersiapanPerawatan,
  infusVitaminManfaatDanJenis,
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
