"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { useDebounce } from "~/lib/hooks/useDebounce";

export interface SearchBarProps {
  initialQuery?: string;
}

export function SearchBar({ initialQuery = "" }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState<string>(initialQuery);
  const debouncedQuery = useDebounce(query, 350);
  const lastNavigatedQuery = useRef<string>(initialQuery.trim());
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync the input when navigation changes the URL query externally
  // (e.g. browser back/forward or clicking "Back to trending").
  useEffect(() => {
    const externalQuery = initialQuery.trim();
    if (externalQuery !== lastNavigatedQuery.current) {
      lastNavigatedQuery.current = externalQuery;
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  const navigate = useCallback(
    (rawValue: string, mode: "push" | "replace") => {
      const trimmed = rawValue.trim();
      if (trimmed === lastNavigatedQuery.current) {
        return;
      }

      lastNavigatedQuery.current = trimmed;

      if (trimmed) {
        const params = new URLSearchParams({ query: trimmed });
        router[mode](`/?${params.toString()}`);
      } else {
        router[mode]("/");
      }
    },
    [router],
  );

  useEffect(() => {
    navigate(debouncedQuery, "replace");
  }, [debouncedQuery, navigate]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(query, "push");
  }

  function handleClear() {
    setQuery("");
    navigate("", "push");
    inputRef.current?.focus();
  }

  return (
    <form
      role="search"
      aria-label="Search movies"
      onSubmit={handleSubmit}
      className="flex w-full max-w-md gap-2"
    >
      <label htmlFor="movie-search" className="sr-only">
        Search for a movie
      </label>
      <div className="flex min-h-11 flex-1 items-center rounded-md border border-border-strong bg-surface has-[input:focus-visible]:border-brand-400 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand-400">
        <input
          ref={inputRef}
          id="movie-search"
          type="search"
          name="query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for a movie…"
          autoComplete="off"
          className="min-h-11 w-full flex-1 bg-transparent py-2 pr-2 pl-3 text-sm text-foreground placeholder:text-muted focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="mr-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded text-xs text-muted hover:bg-surface-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            <span aria-hidden="true">✕</span>
          </button>
        )}
      </div>
      <button
        type="submit"
        className="min-h-11 rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
      >
        Search
      </button>
    </form>
  );
}
