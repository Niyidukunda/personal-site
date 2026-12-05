import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const WRITING_DIR = path.join(process.cwd(), "content", "writing");

export type PostType = "article" | "update";

export type ArticleMeta = {
  slug: string;
  type: PostType;
  title: string;
  date: string;
  summary: string;
  category: string;
  readingTime: string;
  author: string;
  handle: string;
  coverImage?: string;
  externalUrl?: string;
  externalLabel?: string;
  draft: boolean;
};

export type Article = ArticleMeta & {
  html: string;
};

function estimateReadingTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 210));
  return `${minutes} min read`;
}

function parseArticleFile(filename: string): { meta: ArticleMeta; content: string } {
  const slug = filename.replace(/\.md$/, "");
  const fullPath = path.join(WRITING_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  const postType: PostType = data.type === "update" ? "update" : "article";

  const meta: ArticleMeta = {
    slug,
    type: postType,
    title: typeof data.title === "string" ? data.title : slug,
    date: typeof data.date === "string" ? data.date : "2026-01-01",
    summary: typeof data.summary === "string" ? data.summary : "",
    category: typeof data.category === "string" ? data.category : "Engineering",
    readingTime:
      typeof data.readingTime === "string" && data.readingTime.trim()
        ? data.readingTime
        : estimateReadingTime(content),
    author: typeof data.author === "string" && data.author.trim() ? data.author : "Fidele Niyidukunda",
    handle: typeof data.handle === "string" && data.handle.trim() ? data.handle : "@delitweb",
    coverImage:
      typeof data.coverImage === "string" && data.coverImage.trim() ? data.coverImage : undefined,
    externalUrl:
      typeof data.externalUrl === "string" && data.externalUrl.trim() ? data.externalUrl : undefined,
    externalLabel:
      typeof data.externalLabel === "string" && data.externalLabel.trim()
        ? data.externalLabel
        : undefined,
    draft: Boolean(data.draft),
  };

  return { meta, content };
}

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(WRITING_DIR)) {
    return [];
  }

  const isProd = process.env.NODE_ENV === "production";
  const files = fs
    .readdirSync(WRITING_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"));

  return files
    .map((file) => parseArticleFile(file).meta)
    .filter((article) => (isProd ? !article.draft : true))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllFeedItems(): Article[] {
  if (!fs.existsSync(WRITING_DIR)) {
    return [];
  }

  const isProd = process.env.NODE_ENV === "production";
  const files = fs
    .readdirSync(WRITING_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"));

  return files
    .map((file) => {
      const { meta, content } = parseArticleFile(file);
      const html = marked.parse(content, { async: false }) as string;
      return { ...meta, html };
    })
    .filter((article) => (isProd ? !article.draft : true))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllSlugs(): string[] {
  return getAllArticles().map((article) => article.slug);
}

export function getArticleBySlug(slug: string): Article | null {
  const filename = `${slug}.md`;
  const fullPath = path.join(WRITING_DIR, filename);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const { meta, content } = parseArticleFile(filename);
  if (process.env.NODE_ENV === "production" && meta.draft) {
    return null;
  }

  const html = marked.parse(content, { async: false }) as string;
  return { ...meta, html };
}

export function formatArticleDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-ZA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}
