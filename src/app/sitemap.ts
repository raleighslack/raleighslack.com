import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";
import { siteUrl } from "@/lib/site";

/** Lists every page for search engines. Published posts are added automatically. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    { url: siteUrl },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/blog` },
    ...posts.map(({ slug, date }) => ({ url: `${siteUrl}/blog/${slug}`, lastModified: date })),
  ];
}
