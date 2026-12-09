import Link from "next/link";

export default function MovieNotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex max-w-5xl flex-col items-start gap-4 px-4 py-10 focus:outline-none"
    >
      <h1 className="text-2xl font-semibold text-foreground">
        Movie not found
      </h1>
      <p className="text-sm text-muted">
        We couldn&apos;t find the movie you&apos;re looking for. It may have
        been removed or the ID may be invalid.
      </p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
      >
        Back to movies
      </Link>
    </main>
  );
}
