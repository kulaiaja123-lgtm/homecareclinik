import { blogPosts, getBlogPostBySlug } from "@/content/blog";
import { NotFoundError } from "@/lib/api/errors";

/**
 * Blog service — mirrors static blog content for API access
 */
class BlogService {
  async findAll(params?: { page?: number; limit?: number; tag?: string }) {
    let posts = [...blogPosts];
    if (params?.tag) {
      posts = posts.filter((p) => p.tags.includes(params.tag!));
    }
    // Reverse chronological order
    posts.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

    const page = params?.page ?? 1;
    const limit = params?.limit ?? 10;
    const start = (page - 1) * limit;
    const paginated = posts.slice(start, start + limit);

    return {
      data: paginated.map(({ slug, title, excerpt, author, publishDate, featuredImage, tags }) => ({
        slug, title, excerpt, author, publishDate, featuredImage, tags,
      })),
      pagination: { page, limit, total: posts.length, totalPages: Math.ceil(posts.length / limit) },
    };
  }

  async findBySlug(slug: string) {
    const post = getBlogPostBySlug(slug);
    if (!post) throw new NotFoundError("Blog post", slug);
    return post;
  }
}

export const blogService = new BlogService();
