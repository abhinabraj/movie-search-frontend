import { NextResponse, type NextRequest } from "next/server";

import { getMockMovieVideos } from "../../fixtures";
import { parseMovieId, problemResponse } from "../../problem";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id: rawId } = await context.params;
  const id = parseMovieId(rawId);

  if (id === null) {
    return problemResponse(
      400,
      "Invalid request",
      "The movie 'id' must be a positive integer.",
    );
  }

  const videos = getMockMovieVideos(id);
  if (videos === null) {
    return problemResponse(
      404,
      "Movie not found",
      `No movie found with id ${id}.`,
    );
  }

  return NextResponse.json(videos, { status: 200 });
}
