import Link from "next/link";

export interface PaginationProps {
  query: string;
  page: number;
  totalPages: number;
  totalResults: number;
}

function buildPageHref(query: string, targetPage: number): string {
  const params = new URLSearchParams({ query });
  if (targetPage > 1) {
    params.set("page", String(targetPage));
  }
  return `/?${params.toString()}`;
}

function getVisiblePages(
  current: number,
  total: number,
): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages: (number | "ellipsis")[] = [1];

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) {
    pages.push("ellipsis");
  }

  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  if (end < total - 1) {
    pages.push("ellipsis");
  }

  pages.push(total);
  return pages;
}

const navItemBase =
  "inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400";

export function Pagination({
  query,
  page,
  totalPages,
  totalResults,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const hasPrevious = page > 1;
  const hasNext = page < totalPages;
  const visiblePages = getVisiblePages(page, totalPages);

  return (
    <nav
      aria-label="Search results pagination"
      className="flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row"
    >
      <p className="text-xs text-muted">
        Page {page} of {totalPages} ({totalResults}{" "}
        {totalResults === 1 ? "result" : "results"})
      </p>

      <ul className="flex flex-wrap items-center gap-2">
        <li>
          {hasPrevious ? (
            <Link
              href={buildPageHref(query, page - 1)}
              className={`${navItemBase} border-border-strong bg-surface text-foreground hover:bg-surface-hover`}
            >
              Previous
            </Link>
          ) : (
            <a
              role="link"
              aria-disabled="true"
              className={`${navItemBase} cursor-not-allowed border-border bg-surface/50 text-muted`}
            >
              Previous
            </a>
          )}
        </li>

        {visiblePages.map((item, index) => (
          <li key={item === "ellipsis" ? `ellipsis-${index}` : item}>
            {item === "ellipsis" ? (
              <span
                aria-hidden="true"
                className="inline-flex min-h-10 min-w-10 items-center justify-center px-2 py-2 text-sm text-muted"
              >
                …
              </span>
            ) : item === page ? (
              <span
                aria-current="page"
                className={`${navItemBase} border-brand-600 bg-brand-600 text-white`}
              >
                {item}
              </span>
            ) : (
              <Link
                href={buildPageHref(query, item)}
                aria-label={`Go to page ${item}`}
                className={`${navItemBase} border-border-strong bg-surface text-foreground hover:bg-surface-hover`}
              >
                {item}
              </Link>
            )}
          </li>
        ))}

        <li>
          {hasNext ? (
            <Link
              href={buildPageHref(query, page + 1)}
              className={`${navItemBase} border-border-strong bg-surface text-foreground hover:bg-surface-hover`}
            >
              Next
            </Link>
          ) : (
            <a
              role="link"
              aria-disabled="true"
              className={`${navItemBase} cursor-not-allowed border-border bg-surface/50 text-muted`}
            >
              Next
            </a>
          )}
        </li>
      </ul>
    </nav>
  );
}
