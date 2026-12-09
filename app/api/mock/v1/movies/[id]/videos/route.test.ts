import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import type { MovieVideo } from "~/types/movie";
import { GET } from "./route";

function callGet(id: string) {
  const request = new NextRequest(
    `http://localhost:3000/api/mock/v1/movies/${id}/videos`,
  );
  return GET(request, { params: Promise.resolve({ id }) });
}

describe("GET /api/mock/v1/movies/[id]/videos", () => {
  it("returns videos including a YouTube trailer for a movie with videos", async () => {
    const response = await callGet("268");
    expect(response.status).toBe(200);

    const body = (await response.json()) as MovieVideo[];
    expect(body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          key: "dgC9Q0uhX70",
          site: "YouTube",
          type: "Trailer",
        }),
      ]),
    );
  });

  it("returns an empty array for a known movie with no videos", async () => {
    const response = await callGet("364");
    expect(response.status).toBe(200);

    const body = (await response.json()) as MovieVideo[];
    expect(body).toEqual([]);
  });

  it("returns 404 problem+json for an unknown ID", async () => {
    const response = await callGet("9999999");
    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain(
      "application/problem+json",
    );
  });

  it("returns 400 problem+json for an invalid ID", async () => {
    const response = await callGet("invalid");
    expect(response.status).toBe(400);
  });
});
