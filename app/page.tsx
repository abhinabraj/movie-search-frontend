import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchBar } from "~/components/SearchBar";
import {
  SearchResults,
  SearchResultsSkeleton,
} from "~/components/SearchResults";
import { TrendingGrid } from "~/components/TrendingGrid";
import { getTrendingMovies } from "~/lib/api";

// Renders per-request rather than being statically generated at build time,
// since this page depends on the API being reachable — which it isn't
// during `next build` in CI.
export const dynamic = "force-dynamic";

interface HomePageProps {
  searchParams: Promise<{
    query?: string | string[];
    page?: string | string[];
  }>;
}

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const params = await searchParams;
  const query = typeof params.query === "string" ? params.query.trim() : "";

  if (!query) {
    return { title: "Trending Movies" };
  }

  const rawPage = typeof params.page === "string" ? params.page.trim() : "";
  const pageSuffix = rawPage && rawPage !== "1" ? ` (Page ${rawPage})` : "";
  return { title: `Search: ${query}${pageSuffix}` };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const rawQuery = typeof params.query === "string" ? params.query : "";
  const query = rawQuery.trim();
  const rawPage = typeof params.page === "string" ? params.page.trim() : "";
  const page = rawPage ? Number(rawPage) : 1;

  const trendingMovies = query ? null : await getTrendingMovies();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
      <header className="flex flex-col gap-4">
        <h1 className="text-2xl font-semibold text-foreground">
          Movie Search Case
        </h1>
        <SearchBar initialQuery={rawQuery} />
      </header>

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {query ? (
          <Suspense
            key={`${query}:${rawPage || "1"}`}
            fallback={<SearchResultsSkeleton />}
          >
            <SearchResults query={query} page={page} />
          </Suspense>
        ) : (
          <section
            aria-labelledby="trending-heading"
            className="flex flex-col gap-4"
          >
            <h2
              id="trending-heading"
              className="text-lg font-medium text-foreground"
            >
              Trending this week
            </h2>
            <TrendingGrid movies={trendingMovies ?? []} />
          </section>
        )}
      </main>
    </div>
  );
}
