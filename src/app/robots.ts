import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://careonemedisline.id";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/booking"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
