import type { MetadataRoute } from "next";

import { getPosts } from "../lib/blog";
import { SITE_URL } from "../lib/site";

// Public pages only. New posts are added on their own.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().filter((post) => !post.draft);
  return [
    { url: SITE_URL },
    ...(posts.length ? [{ url: `${SITE_URL}/blog`, lastModified: posts[0].date }] : []),
    ...posts.map(({ slug, date }) => ({ url: `${SITE_URL}/blog/${slug}`, lastModified: date })),
  ];
}
