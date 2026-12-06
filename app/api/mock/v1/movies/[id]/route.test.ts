import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import type { MovieDetail } from "~/types/movie";
import { GET } from "./route";

function callGet(id: string) {
  const request = new NextRequest(
    `http://localhost:3000/api/mock/v1/movies/${id}`,
  );
  return GET(request, { params: Promise.resolve({ id }) });
}

describe("GET /api/mock/v1/movies/[id]", () => {
  it("returns movie detail fields for a known ID", async () => {
    const response = await callGet("268");
    expect(response.status).toBe(200);

    const body = (await response.json()) as MovieDetail;
    expect(body.id).toBe(268);
    expect(body.title).toBe("Batman");
    expect(body.runtime).toBe(126);
    expect(body.tagline).toBe(
      "Have you ever danced with the devil in the pale moonlight?",
    );
    expect(body.genres).toEqual(["Fantasy", "Action", "Crime"]);
  });

  it("returns 404 problem+json for an unknown ID", async () => {
    const response = await callGet("9999999");
    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain(
      "application/problem+json",
    );
  });

  it("returns 400 problem+json for an invalid ID", async () => {
    const nonNumeric = await callGet("abc");
    expect(nonNumeric.status).toBe(400);

    const zero = await callGet("0");
    expect(zero.status).toBe(400);
  });
});
