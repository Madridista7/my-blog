import Link from "next/link";

function buildItems(page: number, total: number): (number | "…")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = new Set(
    [1, total, page - 1, page, page + 1].filter(
      (p) => p >= 1 && p <= total,
    ),
  );
  const sorted = [...pages].sort((a, b) => a - b);
  const items: (number | "…")[] = [];
  let prev = 0;
  for (const p of sorted) {
    if (p - prev > 1) items.push("…");
    items.push(p);
    prev = p;
  }
  return items;
}

const btnClass =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-neutral-200 px-3 text-sm text-neutral-600 transition hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-600 dark:hover:text-neutral-100";
const activeClass =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-lg bg-neutral-900 px-3 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900";

export default function Pagination({
  page,
  totalPages,
  basePath,
}: {
  page: number;
  totalPages: number;
  basePath: string;
}) {
  if (totalPages <= 1) return null;

  const href = (p: number) => (p === 1 ? basePath : `${basePath}?page=${p}`);

  return (
    <nav
      aria-label="分页"
      className="flex items-center justify-center gap-1.5"
    >
      {page > 1 && (
        <Link href={href(page - 1)} className={btnClass} aria-label="上一页">
          ←
        </Link>
      )}
      {buildItems(page, totalPages).map((item, i) =>
        item === "…" ? (
          <span key={`gap-${i}`} className="px-1 text-neutral-400">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={href(item)}
            aria-current={item === page ? "page" : undefined}
            className={item === page ? activeClass : btnClass}
          >
            {item}
          </Link>
        ),
      )}
      {page < totalPages && (
        <Link href={href(page + 1)} className={btnClass} aria-label="下一页">
          →
        </Link>
      )}
    </nav>
  );
}
