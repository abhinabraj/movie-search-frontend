export default function MovieDetailLoading() {
  return (
    <main
      id="main-content"
      aria-busy="true"
      className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10"
    >
      <p role="status" className="sr-only">
        Loading movie details…
      </p>
      <div className="h-6 w-32 rounded bg-surface motion-safe:animate-pulse" />

      <div className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-6 sm:flex-row">
        <div className="aspect-[2/3] w-44 shrink-0 rounded-lg bg-background motion-safe:animate-pulse sm:w-52" />
        <div className="flex flex-1 flex-col gap-4">
          <div className="h-8 w-2/3 rounded bg-background motion-safe:animate-pulse" />
          <div className="h-4 w-1/2 rounded bg-background motion-safe:animate-pulse" />
          <div className="flex gap-2">
            <div className="h-6 w-16 rounded-full bg-background motion-safe:animate-pulse" />
            <div className="h-6 w-16 rounded-full bg-background motion-safe:animate-pulse" />
          </div>
          <div className="h-20 w-full rounded bg-background motion-safe:animate-pulse" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="h-6 w-24 rounded bg-surface motion-safe:animate-pulse" />
        <div className="aspect-video w-full rounded-lg bg-surface motion-safe:animate-pulse" />
      </div>
    </main>
  );
}
