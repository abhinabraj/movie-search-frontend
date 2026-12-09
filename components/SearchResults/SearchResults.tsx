import Link from "next/link";

import { Pagination } from "~/components/Pagination";
import { TrendingGrid } from "~/components/TrendingGrid";
import { ApiError, searchMovies } from "~/lib/api";
import type { MovieSearchResponse } from "~/types/movie";
import { SearchError } from "./SearchError";

export interface SearchResultsProps {
  query: string;
  page: number;
}

export async function SearchResults({ query, page }: SearchResultsProps) {
  let data: MovieSearchResponse;

  try {
    data = await searchMovies(query, page);
  } catch (error) {
    if (error instanceof ApiError && error.status === 400) {
      return (
        <SearchError
          title="Invalid search request"
          message="The search query or page number is out of range. Please adjust your search and try again."
        />
      );
    }

    return (
      <SearchError
        title="Something went wrong"
        message="We couldn't reach the movie API. It might be slow, down, or unreachable right now."
      />
    );
  }

  const emptyMessage =
    data.totalResults > 0
      ? `No movies found on page ${data.page}.`
      : `No movies found for "${query}". Try a different search term.`;

  return (
    <section
      aria-labelledby="search-results-heading"
      className="flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2
            id="search-results-heading"
            className="text-lg font-medium text-foreground"
          >
            Search results for &ldquo;{query}&rdquo;
          </h2>
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-sm text-muted"
          >
            {data.totalResults === 0
              ? "No results"
              : `${data.totalResults} ${data.totalResults === 1 ? "result" : "results"}`}
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex min-h-10 items-center rounded py-2 text-sm text-brand-400 hover:text-brand-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
        >
          Back to trending
        </Link>
      </div>

      <TrendingGrid movies={data.results} emptyMessage={emptyMessage} />

      <Pagination
        query={query}
        page={data.page}
        totalPages={data.totalPages}
        totalResults={data.totalResults}
      />
    </section>
  );
}
