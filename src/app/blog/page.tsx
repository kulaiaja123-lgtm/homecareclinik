import type { Metadata } from "next";

import { BlogGrid } from "@/components/shared/BlogGrid";
import { PageHero } from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Blog Kesehatan | Care One Medisline",
  description:
    "Tips & informasi medis terpercaya dari tim Care One Medisline. Baca artikel seputar home care, perawatan lansia, dan layanan kesehatan di rumah.",
};

export default function BlogPage() {
  return (
    <div>
      {/* ─── Page Hero ─────────────────────────────────────────────────── */}
      <PageHero
        title="Blog Kesehatan"
        description="Tips & informasi medis terpercaya dari tim Care One Medisline. Baca artikel seputar home care, perawatan lansia, dan layanan kesehatan di rumah."
        badge="Artikel & Berita"
        breadcrumbs={[{ label: "Blog" }]}
      />

      {/* ─── Blog Grid ─────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24">
        <div className="container">
          <BlogGrid />
        </div>
      </section>
    </div>
  );
}
