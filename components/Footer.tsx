import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-8 dark:border-neutral-800">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-2 px-4 text-sm text-neutral-400 sm:flex-row sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {siteConfig.author}
        </p>
        <p>
          Powered by Next.js ·{" "}
          <a
            href="/rss.xml"
            className="transition hover:text-neutral-600 dark:hover:text-neutral-200"
          >
            RSS
          </a>
        </p>
      </div>
    </footer>
  );
}
