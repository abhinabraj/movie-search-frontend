import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import type { MovieSearchResponse } from "~/types/movie";
import { GET } from "./route";

function makeRequest(queryString: string) {
  return new NextRequest(
    `http://localhost:3000/api/mock/v1/movies/search${queryString}`,
  );
}

describe("GET /api/mock/v1/movies/search", () => {
  it("returns paginated results across at least 3 pages for batman", async () => {
    const response = await GET(makeRequest("?query=batman&page=1"));
    expect(response.status).toBe(200);

    const body = (await response.json()) as MovieSearchResponse;
    expect(body.page).toBe(1);
    expect(body.totalPages).toBeGreaterThanOrEqual(3);
    expect(body.totalResults).toBeGreaterThan(24);
    expect(body.results).toHaveLength(12);
  });

  it("returns 200 with empty results for noresults", async () => {
    const response = await GET(makeRequest("?query=noresults"));
    expect(response.status).toBe(200);

    const body = (await response.json()) as MovieSearchResponse;
    expect(body).toEqual({
      page: 1,
      totalPages: 0,
      totalResults: 0,
      results: [],
    });
  });

  it("returns 503 problem+json for error", async () => {
    const response = await GET(makeRequest("?query=error"));
    expect(response.status).toBe(503);
    expect(response.headers.get("content-type")).toContain(
      "application/problem+json",
    );

    const body = (await response.json()) as { status: number; title: string };
    expect(body.status).toBe(503);
  });

  it("returns 400 problem+json when query is missing or page is out of range", async () => {
    const missingQuery = await GET(makeRequest("?query=%20%20"));
    expect(missingQuery.status).toBe(400);
    expect(missingQuery.headers.get("content-type")).toContain(
      "application/problem+json",
    );

    const badPage = await GET(makeRequest("?query=batman&page=501"));
    expect(badPage.status).toBe(400);

    const nonNumericPage = await GET(makeRequest("?query=batman&page=abc"));
    expect(nonNumericPage.status).toBe(400);
  });
});
