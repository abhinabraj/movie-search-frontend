"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export interface SearchErrorProps {
  title?: string;
  message: string;
}

export function SearchError({
  title = "Something went wrong",
  message,
}: SearchErrorProps) {
  const router = useRouter();

  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-4 rounded-lg border border-border bg-surface p-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        <p className="text-sm text-muted">{message}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => router.refresh()}
          className="min-h-11 rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-md border border-border-strong px-4 py-2 text-sm font-medium text-foreground hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
        >
          Back to trending
        </Link>
      </div>
    </div>
  );
}
