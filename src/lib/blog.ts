import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

import { Post } from "../types";

// Posts are Markdown files in content/blog; the file name is the address. Read at build time only.
const FOLDER = path.join(process.cwd(), "content", "blog");
const SHOW_DRAFTS = process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "1";

// Splits the "key: value" lines between the --- marks from the text below them.
const parse = (slug: string): Post & { body: string } => {
  const source = fs.readFileSync(path.join(FOLDER, `${slug}.md`), "utf8").replace(/\r\n/g, "\n");
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`content/blog/${slug}.md must start with a --- block`);

  const fields: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const colon = line.indexOf(":");
    if (colon > 0) fields[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  for (const key of ["title", "description", "date"]) {
    if (!fields[key]) throw new Error(`content/blog/${slug}.md needs a "${key}"`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date)) {
    throw new Error(`content/blog/${slug}.md: date must look like 2026-12-30`);
  }
  const body = match[2];
  return {
    slug,
    title: fields.title,
    description: fields.description,
    date: fields.date,
    tags: (fields.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
    draft: fields.draft === "true",
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
    body,
  };
};

// Newest first. Drafts only show up in `npm run dev`, or with SHOW_DRAFTS=1.
export const getPosts = (): Post[] => {
  if (!fs.existsSync(FOLDER)) return [];
  return fs
    .readdirSync(FOLDER)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { body: _body, ...post } = parse(file.slice(0, -3));
      return post;
    })
    .filter((post) => SHOW_DRAFTS || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
};

// The HTML comes from our own files, never from visitors.
export const getPost = (slug: string) => {
  const post = getPosts().find((p) => p.slug === slug);
  return post && { ...post, html: marked.parse(parse(slug).body, { async: false }) };
};

// "2026-12-30" -> "30 Dec 2026" (UTC so the day never shifts)
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
