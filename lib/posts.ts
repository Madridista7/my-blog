import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { extractHeadings, type TocItem } from "./toc";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO 字符串
  tags: string[];
  readingTime: number; // 分钟
  searchText: string; // 纯文本内容（截断），供归档页全站搜索
}

export interface Post extends PostMeta {
  content: string; // MDX 正文
  headings: TocItem[];
}

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

/** 去除 MDX 语法，得到用于搜索 / 估算阅读时长的纯文本 */
function stripMdx(mdx: string): string {
  return mdx
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function readingTimeOf(content: string): number {
  const text = stripMdx(content);
  return Math.max(1, Math.round(text.length / 400));
}

function toMeta(
  slug: string,
  data: Record<string, unknown>,
  content: string,
): PostMeta {
  const title = typeof data.title === "string" ? data.title : slug;
  const description =
    typeof data.description === "string" ? data.description : "";
  const date =
    data.date instanceof Date
      ? data.date.toISOString()
      : String(data.date ?? "");
  const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];

  return {
    slug,
    title,
    description,
    date,
    tags,
    readingTime: readingTimeOf(content),
    searchText: stripMdx(content).slice(0, 4000),
  };
}

/** 所有文章（按日期倒序） */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx"));
  return files
    .map((file) => {
      const source = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
      const { data, content } = matter(source);
      return toMeta(file.replace(/\.mdx$/, ""), data, content);
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** 单篇文章（含正文与目录），不存在时返回 null */
export function getPostBySlug(slug: string): Post | null {
  const file = path.join(POSTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const source = fs.readFileSync(file, "utf8");
  const { data, content } = matter(source);
  return {
    ...toMeta(slug, data, content),
    content,
    headings: extractHeadings(content),
  };
}

/** 上一篇 / 下一篇（按日期倒序排列） */
export function getAdjacentPosts(slug: string): {
  prev?: PostMeta;
  next?: PostMeta;
} {
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return { prev: posts[index - 1], next: posts[index + 1] };
}

/** 全部标签及出现次数（按次数降序） */
export function getAllTags(): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort(
      (a, b) => b.count - a.count || a.name.localeCompare(b.name, "zh-CN"),
    );
}
