import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { blogArticles } from "@/data/blog";
import { SITE_CONFIG } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const now = new Date();

  const staticRoutes = [
    { route: "", priority: 1, changeFrequency: "weekly" as const },
    { route: "/products", priority: 0.95, changeFrequency: "weekly" as const },
    { route: "/services", priority: 0.85, changeFrequency: "monthly" as const },
    { route: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/portfolio", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    { route: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
    { route: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" as const },
    { route: "/terms", priority: 0.4, changeFrequency: "yearly" as const },
  ].map(({ route, priority, changeFrequency }) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
    images: product.screenshots
      .map((shot) => shot.image)
      .filter((img, idx, arr) => arr.indexOf(img) === idx)
      .map((img) => `${baseUrl}${img}`),
  }));

  const blogRoutes = blogArticles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
