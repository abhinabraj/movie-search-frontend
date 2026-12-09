import { NextResponse, type NextRequest } from "next/server";

import type { MovieSearchResponse } from "~/types/movie";
import { MOCK_MOVIES_LIST } from "../fixtures";

const PAGE_SIZE = 12;
const MAX_PAGE = 500;
const SLOW_DELAY_MS = 3000;

function problemResponse(status: number, title: string, detail: string) {
  return NextResponse.json(
    {
      type: "about:blank",
      title,
      status,
      detail,
    },
    {
      status,
      headers: {
        "Content-Type": "application/problem+json",
      },
    },
  );
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawQuery = searchParams.get("query");
  const query = rawQuery?.trim() ?? "";

  if (!query) {
    return problemResponse(
      400,
      "Invalid request",
      "The 'query' parameter is required and cannot be empty.",
    );
  }

  const rawPage = searchParams.get("page");
  let page = 1;

  if (rawPage !== null && rawPage !== "") {
    if (!/^\d+$/.test(rawPage)) {
      return problemResponse(
        400,
        "Invalid request",
        "The 'page' parameter must be a whole number between 1 and 500.",
      );
    }

    page = Number(rawPage);
    if (page < 1 || page > MAX_PAGE) {
      return problemResponse(
        400,
        "Invalid request",
        "The 'page' parameter must be a whole number between 1 and 500.",
      );
    }
  }

  const normalizedQuery = query.toLowerCase();

  if (normalizedQuery === "error") {
    return problemResponse(
      503,
      "Service unavailable",
      "The upstream movie service is currently unavailable.",
    );
  }

  if (normalizedQuery === "noresults") {
    const emptyResponse: MovieSearchResponse = {
      page,
      totalPages: 0,
      totalResults: 0,
      results: [],
    };
    return NextResponse.json(emptyResponse, { status: 200 });
  }

  if (normalizedQuery === "slow") {
    await new Promise((resolve) => setTimeout(resolve, SLOW_DELAY_MS));
  }

  const matched =
    normalizedQuery === "slow"
      ? MOCK_MOVIES_LIST
      : MOCK_MOVIES_LIST.filter(
          (movie) =>
            movie.title.toLowerCase().includes(normalizedQuery) ||
            (movie.overview?.toLowerCase().includes(normalizedQuery) ?? false),
        );

  // Fall back to the full fixture set for arbitrary queries so any normal query
  // demonstrates multi-page results (use "noresults" to test the empty state).
  const source = matched.length > 0 ? matched : MOCK_MOVIES_LIST;
  const totalResults = source.length;
  const totalPages = Math.ceil(totalResults / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const results = source.slice(start, start + PAGE_SIZE);

  const response: MovieSearchResponse = {
    page,
    totalPages,
    totalResults,
    results,
  };

  return NextResponse.json(response, { status: 200 });
}
