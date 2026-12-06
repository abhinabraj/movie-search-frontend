import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MovieTrailer } from "~/components/MovieTrailer";
import { ApiError, getMovieById, getMovieVideos } from "~/lib/api";

export const dynamic = "force-dynamic";

interface MovieDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: MovieDetailPageProps): Promise<Metadata> {
  const { id: rawId } = await params;
  if (!/^\d+$/.test(rawId)) {
    return { title: "Movie not found" };
  }

  const movieId = Number(rawId);
  if (!Number.isSafeInteger(movieId) || movieId < 1) {
    return { title: "Movie not found" };
  }

  try {
    const movie = await getMovieById(movieId);
    return {
      title: movie.title,
      description: movie.overview ?? `Details and trailer for ${movie.title}.`,
    };
  } catch {
    return { title: "Movie not found" };
  }
}

function formatRuntime(minutes: number | null): string | null {
  if (minutes === null || minutes <= 0) {
    return null;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainingMinutes}m`;
  }
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${remainingMinutes}m`;
}

export default async function MovieDetailPage({
  params,
}: MovieDetailPageProps) {
  const { id: rawId } = await params;

  if (!/^\d+$/.test(rawId)) {
    notFound();
  }

  const movieId = Number(rawId);
  if (!Number.isSafeInteger(movieId) || movieId < 1) {
    notFound();
  }

  const [movieResult, videosResult] = await Promise.allSettled([
    getMovieById(movieId),
    getMovieVideos(movieId),
  ]);

  if (movieResult.status === "rejected") {
    const error = movieResult.reason;
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.status === 400)
    ) {
      notFound();
    }
    throw error;
  }

  const movie = movieResult.value;
  const videos = videosResult.status === "fulfilled" ? videosResult.value : [];
  const runtime = formatRuntime(movie.runtime);
  const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : null;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10 focus:outline-none"
    >
      <nav aria-label="Breadcrumb">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm text-brand-400 hover:text-brand-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
        >
          <span aria-hidden="true">&larr;</span>
          Back to movies
        </Link>
      </nav>

      <article className="overflow-hidden rounded-xl border border-border bg-surface">
        {movie.backdropPath && (
          <div className="relative h-48 w-full sm:h-64">
            <Image
              src={`https://image.tmdb.org/t/p/w1280${movie.backdropPath}`}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />
          </div>
        )}

        <div className="flex flex-col gap-6 p-6 sm:flex-row">
          <div className="relative aspect-[2/3] w-44 shrink-0 overflow-hidden rounded-lg border border-border bg-background sm:w-52">
            {movie.posterPath ? (
              <Image
                src={`https://image.tmdb.org/t/p/w500${movie.posterPath}`}
                alt={`${movie.title} poster`}
                fill
                priority
                sizes="(min-width: 640px) 208px, 176px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-muted">
                No poster
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col gap-4">
            <header className="flex flex-col gap-1.5">
              <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-sm text-muted italic">{movie.tagline}</p>
              )}
            </header>

            <dl className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
              {year && (
                <div>
                  <dt className="sr-only">Release date</dt>
                  <dd>{movie.releaseDate}</dd>
                </div>
              )}
              {runtime && (
                <div>
                  <dt className="sr-only">Runtime</dt>
                  <dd>{runtime}</dd>
                </div>
              )}
              <div>
                <dt className="sr-only">Rating</dt>
                <dd className="font-medium text-accent-400">
                  <span aria-hidden="true">
                    ★ {movie.voteAverage.toFixed(1)}
                  </span>
                  <span className="sr-only">
                    Rated {movie.voteAverage.toFixed(1)} out of 10
                  </span>
                </dd>
              </div>
            </dl>

            {movie.genres.length > 0 && (
              <ul aria-label="Genres" className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <li
                    key={genre}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {genre}
                  </li>
                ))}
              </ul>
            )}

            <p className="text-sm leading-relaxed text-foreground/90">
              {movie.overview ?? "No overview available for this movie."}
            </p>
          </div>
        </div>
      </article>

      <MovieTrailer videos={videos} movieTitle={movie.title} />
    </main>
  );
}
