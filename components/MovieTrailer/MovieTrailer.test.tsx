import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MovieTrailer } from "./MovieTrailer";

describe("MovieTrailer", () => {
  it("embeds the YouTube trailer and ignores non-YouTube videos", () => {
    render(
      <MovieTrailer
        movieTitle="Batman"
        videos={[
          {
            key: "vimeo-123",
            name: "Vimeo Trailer",
            site: "Vimeo",
            type: "Trailer",
          },
          {
            key: "teaser-key",
            name: "Teaser",
            site: "YouTube",
            type: "Teaser",
          },
          {
            key: "dgC9Q0uhX70",
            name: "Official Trailer",
            site: "YouTube",
            type: "Trailer",
          },
        ]}
      />,
    );

    const iframe = screen.getByTitle("Official Trailer");
    expect(iframe).toHaveAttribute(
      "src",
      "https://www.youtube.com/embed/dgC9Q0uhX70",
    );
  });

  it("renders a fallback message when there are no YouTube videos", () => {
    render(
      <MovieTrailer
        movieTitle="Batman Returns"
        videos={[
          {
            key: "vimeo-only",
            name: "Vimeo Clip",
            site: "Vimeo",
            type: "Trailer",
          },
        ]}
      />,
    );

    expect(
      screen.getByText("No trailer available for this movie."),
    ).toBeInTheDocument();
  });
});
