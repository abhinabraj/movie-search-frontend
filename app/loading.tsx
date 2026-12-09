export default function Loading() {
  return (
    <main
      id="main-content"
      aria-busy="true"
      className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10"
    >
      <p role="status" className="sr-only">
        Loading movies…
      </p>
      <div className="flex flex-col gap-4">
        <div className="h-8 w-64 rounded bg-surface motion-safe:animate-pulse" />
        <div className="h-11 w-full max-w-md rounded-md bg-surface motion-safe:animate-pulse" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="h-6 w-48 rounded bg-surface motion-safe:animate-pulse" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[2/3] w-full rounded-lg bg-surface motion-safe:animate-pulse"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
