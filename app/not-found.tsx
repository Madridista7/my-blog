import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <p className="text-6xl font-bold">404</p>
      <p className="mt-4 text-neutral-500 dark:text-neutral-400">
        你访问的页面不存在
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
      >
        返回首页
      </Link>
    </div>
  );
}
