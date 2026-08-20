import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";

const PAGE_SIZE = 5;

export const metadata: Metadata = {
  title: "首页",
  description: siteConfig.description,
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const all = getAllPosts();
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const page = Math.min(
    Math.max(1, Number(params.page) || 1),
    totalPages,
  );
  const posts = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <section className="py-10 sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {siteConfig.name}
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-neutral-600 dark:text-neutral-400">
          {siteConfig.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <Link
            href="/posts"
            className="rounded-full bg-neutral-900 px-4 py-1.5 font-medium text-white transition hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            全部文章 →
          </Link>
          {siteConfig.github && (
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-neutral-200 px-4 py-1.5 font-medium text-neutral-600 transition hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-600 dark:hover:text-neutral-100"
            >
              GitHub
            </a>
          )}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
          最新文章
        </h2>
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-10">
          <Pagination page={page} totalPages={totalPages} basePath="/" />
        </div>
      </section>
    </>
  );
}
