import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/posts";
import PostSearch from "@/components/PostSearch";

export const metadata: Metadata = {
  title: "归档",
  description: "按标签筛选与搜索全部文章。",
};

function chipClass(active: boolean): string {
  return active
    ? "rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
    : "rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600 transition hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-600 dark:hover:text-neutral-100";
}

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const activeTag = tag || undefined;
  const all = getAllPosts();
  const tags = getAllTags();
  const filtered = activeTag
    ? all.filter((post) => post.tags.includes(activeTag))
    : all;

  return (
    <>
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          文章归档
        </h1>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
          共 {all.length} 篇文章，按标签筛选或搜索。
        </p>
      </header>

      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/posts"
          className={chipClass(!activeTag)}
          aria-current={!activeTag ? "page" : undefined}
        >
          全部
        </Link>
        {tags.map((t) => (
          <Link
            key={t.name}
            href={`/posts?tag=${encodeURIComponent(t.name)}`}
            className={chipClass(activeTag === t.name)}
            aria-current={activeTag === t.name ? "page" : undefined}
          >
            {t.name} <span className="opacity-60">{t.count}</span>
          </Link>
        ))}
      </div>

      <PostSearch posts={filtered} />
    </>
  );
}
