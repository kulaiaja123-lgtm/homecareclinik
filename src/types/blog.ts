export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishDate: string;
  updatedDate?: string;
  featuredImage: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  relatedServices: string[];
  readingTime: number;
}
