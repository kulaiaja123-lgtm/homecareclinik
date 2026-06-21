import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getBlogPostBySlug, blogPosts } from "@/content/blog";
import { BlogPost } from "@/types/blog";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User, Clock, CheckCircle2 } from "lucide-react";
import Image from "next/image";

type Props = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Artikel Tidak Ditemukan",
    };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.featuredImage],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.featuredImage],
    },
  };
}


export default function BlogPostPage({ params }: Props) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": post.featuredImage,
    "datePublished": post.publishDate,
    "dateModified": post.updatedDate || post.publishDate,
    "author": {
      "@type": "Person",
      "name": post.author,
    },
    "description": post.metaDescription,
  };

  return (
    <article className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-4 py-8">
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>&gt;</span>
          <Link href="/blog" className="hover:text-primary transition-colors">
            Blog
          </Link>
          <span>&gt;</span>
          <span className="text-foreground truncate max-w-[200px] md:max-w-none">
            {post.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12">
          <div className="lg:col-span-7">
            <header className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                  {post.category}
                </span>
                <span className="text-sm text-muted-foreground">
                  {post.readingTime} min read
                </span>
              </div>
              <h1 className="text-h1 font-heading font-bold text-foreground mb-6 leading-tight">
                {post.title}
              </h1>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-8">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-foreground">{post.author}</span>
                </div>
                <span>•</span>
                <time dateTime={post.publishDate}>
                  {new Date(post.publishDate).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              </div>
              <div className="relative w-full aspect-video mb-8">
                <Image
                  src={post.featuredImage}
                  alt={post.title}
                  fill
                  className="rounded-2xl object-cover shadow-lg"
                  sizes="(max-width: 768px) 100vw, 70vw"
                />
              </div>
            </header>

            <div className="prose prose-slate max-w-none leading-relaxed text-foreground/90">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>

            <div className="mt-16 p-8 bg-primary/5 border border-primary/20 rounded-3xl text-center">
              <h3 className="text-h3 font-heading font-bold text-foreground mb-4">
                Butuh Layanan Home Care Profesional?
              </h3>
              <p className="text-body text-muted-foreground mb-6 max-w-2xl mx-auto">
                Kami siap membantu memberikan perawatan terbaik untuk keluarga Anda di rumah. 
                Konsultasikan kebutuhan Anda dengan tim medis kami sekarang.
              </p>
              <Button asChild size="lg" className="bg-whatsapp hover:bg-whatsapp-hover text-white gap-2 mt-4">
                <a href="https://wa.me/62811666584" target="_blank" rel="noopener noreferrer">
                  Konsultasi via WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <aside className="lg:col-span-3 space-y-8">
            <div className="p-6 bg-card border border-border rounded-2xl shadow-sm">
              <h4 className="text-h4 font-heading font-bold text-foreground mb-4">
                Booking Layanan
              </h4>
              <p className="text-small text-muted-foreground mb-6">
                Dapatkan perawatan kesehatan berkualitas tanpa harus keluar rumah.
              </p>
              <Link 
                href="/booking"
                className="block w-full py-3 px-4 bg-primary text-primary-foreground text-center font-medium rounded-xl hover:bg-primary/90 transition-colors"
              >
                Buat Janji Sekarang
              </Link>
            </div>

            <div className="p-6 bg-card border border-border rounded-2xl shadow-sm">
              <h4 className="text-h4 font-heading font-bold text-foreground mb-6">
                Artikel Terkait
              </h4>
              <div className="space-y-6">
                {relatedPosts.map((related) => (
                  <Link 
                    key={related.slug} 
                    href={`/blog/${related.slug}`}
                    className="group block"
                  >
                    <div className="relative w-full h-32 mb-3">
                      <Image 
                        src={related.featuredImage} 
                        alt={related.title}
                        fill
                        className="object-cover rounded-xl group-hover:opacity-90 transition-opacity"
                        sizes="(max-width: 768px) 100vw, 30vw"
                      />
                    </div>
                    <h5 className="text-small font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {related.title}
                    </h5>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
