import { execSync } from "node:child_process";
import type { MetadataRoute } from "next";

import { projects } from "../constants/constants";
import { getPosts } from "../lib/blog";
import { SITE_URL } from "../lib/site";

// When the site last changed: the date of its last commit. Left out if git isn't available.
const lastModified = () => {
  try {
    return execSync("git log -1 --format=%cs -- src public", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || undefined;
  } catch {
    return undefined;
  }
};

// Public pages only, with the project pictures for Google Images. New posts are added on their own.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().filter((post) => !post.draft);
  return [
    { url: SITE_URL, lastModified: lastModified(), images: projects.map((p) => SITE_URL + p.cover.src) },
    ...(posts.length ? [{ url: `${SITE_URL}/blog`, lastModified: posts[0].date }] : []),
    ...posts.map(({ slug, date }) => ({ url: `${SITE_URL}/blog/${slug}`, lastModified: date })),
  ];
}
