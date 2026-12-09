import type { MovieVideo } from "~/types/movie";

export function selectYouTubeTrailer(videos: MovieVideo[]): MovieVideo | null {
  const youtubeVideos = videos.filter((video) => video.site === "YouTube");
  if (youtubeVideos.length === 0) {
    return null;
  }

  return (
    youtubeVideos.find((video) => video.type === "Trailer") ??
    youtubeVideos[0] ??
    null
  );
}

export interface MovieTrailerProps {
  videos: MovieVideo[];
  movieTitle: string;
}

export function MovieTrailer({ videos, movieTitle }: MovieTrailerProps) {
  const trailer = selectYouTubeTrailer(videos);

  return (
    <section aria-labelledby="trailer-heading" className="flex flex-col gap-4">
      <h2 id="trailer-heading" className="text-lg font-medium text-foreground">
        Trailer
      </h2>

      {trailer ? (
        <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-surface">
          <iframe
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title={trailer.name || `${movieTitle} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="h-full w-full"
          />
        </div>
      ) : (
        <p className="text-sm text-muted">
          No trailer available for this movie.
        </p>
      )}
    </section>
  );
}
