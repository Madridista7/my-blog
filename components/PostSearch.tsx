"use client";

import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/posts";
import PostCard from "./PostCard";

/** 归档页搜索：在标题、描述、标签与正文纯文本中过滤 */
export default function PostSearch({ posts }: { posts: PostMeta[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((post) =>
      [post.title, post.description, post.searchText, ...post.tags]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [posts, query]);

  return (
    <div>
      <div className="relative mb-4">
        <svg
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索标题、标签或内容…"
          className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:focus:border-neutral-600"
        />
      </div>
      <p className="mb-4 text-sm text-neutral-500 dark:text-neutral-400">
        {query.trim()
          ? `找到 ${results.length} 篇相关文章`
          : `共 ${posts.length} 篇文章`}
      </p>
      <div className="space-y-4">
        {results.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        {results.length === 0 && (
          <p className="py-12 text-center text-sm text-neutral-400">
            没有找到相关文章
          </p>
        )}
      </div>
    </div>
  );
}
