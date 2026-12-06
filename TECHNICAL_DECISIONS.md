# Technical Decisions & Architecture Notes

This document explains the architectural choices, trade-offs, assumptions, accessibility measures, and known limitations of the **Movie Search Frontend** implementation.

## 1. Problem-Solving Approach & Prioritization

Work was sequenced by priority tier from the assessment requirements so that core functionality was verifiable end-to-end before layering enhancements:

1. **P0 — Core functionality:**
   - Defined contract types (`Movie`, `MovieSearchResponse`) in `types/movie.ts` and added `searchMovies(query, page)` in `lib/api.ts` following the existing `apiFetch` pattern.
   - Implemented isolated mock route handlers under `app/api/mock/v1/movies/` (`trending` and `search`) covering normal multi-page results, empty results, slow responses, `503` failures, and `400` validation errors.
   - Wired `SearchBar`, URL-driven search results (`app/page.tsx`), and `Pagination`, reusing `TrendingGrid` and `MovieCard`.
2. **P1 — States & Accessibility:**
   - Added loading skeletons, empty states, and recoverable error UI for search alongside the existing root `app/loading.tsx` and `app/error.tsx`.
   - Conducted a full WCAG 2.2 Level AA audit across layouts, pages, components, and CSS theme tokens (keyboard navigation, ARIA 1.2 validity, color/non-text contrast, touch target sizes, status announcements, and reduced motion).
3. **P2 — Movie detail & trailer:**
   - Added `MovieDetail` and `MovieVideo` types, `getMovieById(id)` and `getMovieVideos(id)` in `lib/api.ts`, and mock handlers for `GET /movies/{id}` and `GET /movies/{id}/videos`.
   - Built `/movies/[id]` (`page.tsx`, `loading.tsx`, `not-found.tsx`), linked `MovieCard` to `/movies/[id]`, and added `MovieTrailer` filtering strictly to `site === "YouTube"` videos.
4. **P3 — Stretch (selected):**
   - Implemented a generic `useDebounce` hook (`lib/hooks/useDebounce.ts`) to debounce typing in `SearchBar` (350 ms) without dropping immediate form submission.

### What was skipped and why

- **TV/series search (P3):** Skipped because it sits outside the agreed API contract (`GET /movies/...`) and would introduce speculative contract changes that the backend does not expose.
- **Custom caching / revalidation layer (P3):** Skipped to keep data fetching aligned with the starter app's `cache: "no-store"` + `dynamic = "force-dynamic"` model and avoid stale responses when switching to the live backend.

---

## 2. Rendering Strategy (Server vs. Client)

The application keeps data fetching and rendering on the server by default and isolates client interactivity to the smallest possible leaf components.

| Component / Route                                                       | Rendering                          | Responsibility & Rationale                                                                                                                       |
| ----------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `app/page.tsx`                                                          | Server Component (`force-dynamic`) | Reads `searchParams` (`query`, `page`), fetches trending movies when idle, or streams `<SearchResults>` inside a keyed `<Suspense>` boundary.    |
| `components/SearchResults/SearchResults.tsx`                            | Server Component                   | Calls server-only `searchMovies(query, page)`, handles `ApiError`, and renders `TrendingGrid` + `Pagination`.                                    |
| `components/TrendingGrid/TrendingGrid.tsx`                              | Server Component                   | Renders the responsive semantic movie list (`<ul>`/`<li>`) and empty state.                                                                      |
| `components/MovieCard/MovieCard.tsx`                                    | Server Component                   | Links to `/movies/[id]` and displays poster, title, release year, and rating.                                                                    |
| `components/Pagination/Pagination.tsx`                                  | Server Component                   | Renders `<Link>`-based pagination controls driven by `page`, `totalPages`, and `totalResults` with zero client JS.                               |
| `app/movies/[id]/page.tsx` & `components/MovieTrailer/MovieTrailer.tsx` | Server Component (`force-dynamic`) | Fetches movie details and videos in parallel via server-only `lib/api.ts`, triggers `notFound()` on `404`/`400`, and embeds the YouTube trailer. |
| `components/SearchBar/SearchBar.tsx`                                    | Client Component (`"use client"`)  | Manages controlled input state, 350 ms debouncing (`useDebounce`), keyboard clear action, and URL updates via `useRouter`.                       |
| `components/SearchResults/SearchError.tsx` & `app/error.tsx`            | Client Component (`"use client"`)  | Provides interactive recovery (`router.refresh()` / `reset()`).                                                                                  |

### Why `<Suspense>` wraps `SearchResults` instead of awaiting inside `HomePage`

In Next.js App Router, `<Suspense>` catches async rendering inside a child Server Component. Wrapping `<SearchResults key={`${query}:${page}`} />` in `<Suspense fallback={<SearchResultsSkeleton />}>` keeps `<header>` and `<SearchBar>` mounted and focused while slow queries (`?query=slow`) stream in, rather than unmounting the entire page via `app/loading.tsx`.

---

## 3. Technical Decisions & Trade-Offs

### URL-driven search state (`/?query=...&page=...`) vs. client state + proxy API

- **Decision:** Store active `query` and `page` in the URL and fetch on the server via `lib/api.ts`.
- **Rationale:** Preserves `"server-only"` on `lib/api.ts`, keeps the app decoupled from whether it talks to the mock or real backend, makes every search and page bookmarkable/shareable, and supports native browser Back/Forward navigation.
- **Trade-off:** Each query or page transition triggers a server render rather than purely client-side state updates. Using `<Suspense>` streaming keeps the transition responsive and preserves input focus.

### Debounced `router.replace` + immediate submit `router.push`

- **Decision:** Typing updates the URL after a 350 ms debounce via `router.replace`; pressing Enter or clicking **Search** navigates immediately via `router.push`. A `lastNavigatedQuery` ref tracks the last navigated value so initial mount and pagination (`?query=batman&page=2`) never trigger redundant navigations or reset the page to 1.
- **Rationale:** Prevents polluting browser history on every pause while typing, avoids double-navigating after explicit submit, and syncs cleanly when navigating externally (browser Back/Forward or **Back to trending**).
- **Trade-off:** Slightly more coordination logic inside `SearchBar` than a submit-only form, covered by unit tests in `components/SearchBar/SearchBar.test.tsx`.

### Numbered `<Link>` pagination vs. infinite scroll

- **Decision:** Built `<Pagination>` with Previous/Next and numbered page `<Link>` elements (with compact ellipsis when `totalPages > 7`).
- **Rationale:** Zero client JavaScript, direct access to any page URL, predictable keyboard/screen-reader behavior, and clear feedback on total pages and results (`Page X of Y (N results)`).
- **Trade-off:** Requires clicking between pages instead of continuous scrolling.

### Scoped inline `SearchError` vs. full-page `app/error.tsx`

- **Decision:** Catch `ApiError` inside `SearchResults` and render `<SearchError role="alert">` inline while keeping `app/error.tsx` for root-level failures (e.g., trending API unreachable).
- **Rationale:** If a search returns `503` (`query=error`) or `400` (`page=501`), the user sees the same error pattern and **Try again** action (`router.refresh()`) without losing the search bar, so they can immediately correct or change their query.
- **Trade-off:** Adds a dedicated error component alongside `app/error.tsx`, though both share the same visual language and recovery pattern.

### Mock API via Next.js Route Handlers (`app/api/mock/v1/`) vs. MSW / `json-server`

- **Decision:** Implemented mock endpoints as Next.js Route Handlers under `app/api/mock/v1/movies/` with shared fixtures (`fixtures.ts`) and RFC 7807 helpers (`problem.ts`) kept strictly inside that folder.
- **Rationale:** Requires no extra dependencies or separate background process, works reliably with server-side `fetch()` in Next.js App Router, and makes removing the mock a single `rm -rf app/api/mock` once the real backend is connected.
- **Trade-off:** Relies on the Next.js server being able to call itself over `http://localhost:3000` during local development (`NEXT_PUBLIC_API_BASE_URL`).

### Parallel `Promise.allSettled` on `/movies/[id]`

- **Decision:** Fetch `getMovieById(id)` and `getMovieVideos(id)` concurrently with `Promise.allSettled`.
- **Rationale:** Avoids sequential request waterfalls. If the movie does not exist (`404`/`400`), `notFound()` renders the 404 route; if the videos call fails independently, the page degrades gracefully and shows `"No trailer available for this movie."` instead of failing the entire detail view.
- **Trade-off:** A transient failure on `/movies/{id}/videos` is treated the same as an empty video list rather than showing a separate trailer retry UI.

### Reusing existing components

- **Decision:** Reused `TrendingGrid` (adding an optional `emptyMessage` prop, defaulting to `"No trending movies right now."`) and `MovieCard` (wrapped in `<Link href="/movies/${movie.id}">`) for both trending and search results.
- **Rationale:** Keeps visual styling and card behavior identical across views with minimal code duplication.

---

## 4. Accessibility & Inclusive UX (WCAG 2.2 Level AA)

Accessibility was treated as a core requirement and audited against **WCAG 2.2 AA** and **ARIA 1.2**:

- **Keyboard Navigation & Bypass Blocks (SC 2.1.1, 2.4.1, 2.4.7, 2.4.11):**
  - Added an `sr-only focus:not-sr-only` **Skip to main content** link in `app/layout.tsx` targeting `#main-content` across all pages.
  - Separated `<header>` (`banner`) and `<main id="main-content">` as top-level landmarks on the home page; labeled `<form role="search" aria-label="Search movies">`, `<nav aria-label="Breadcrumb">`, and `<nav aria-label="Search results pagination">`.
  - Hid the native Chromium/WebKit `::-webkit-search-cancel-button` (which is not keyboard-focusable via `Tab` and absent in Firefox) and replaced it with a real keyboard-accessible `<button type="button" aria-label="Clear search">` that refocuses the input on clear.
  - Standardized high-contrast `focus-visible` outlines using `--color-brand-400` (`#60a5fa`, **7.64:1** against background and **7.05:1** against surface).
- **Touch Target Size & Spacing (SC 2.5.8):**
  - Structured the search input and clear button side-by-side inside a flex container (avoiding overlapping interactive elements flagged by Lighthouse's `target-size` audit).
  - Sized interactive targets at **36×36px** (clear button), **40×40px** (pagination controls), and **44px minimum height** (`min-h-11`) for the search input, primary buttons, and back links.
- **Color & Non-Text Contrast (SC 1.4.3, 1.4.11):**
  - Verified foreground/background ratios mathematically: primary text `17.82:1`, muted text `6.92:1`–`7.50:1`, primary button `white` on `brand-600` `5.17:1`, and added `--color-brand-700` (`#1d4ed8`, **6.70:1** with white) so button hover states never dip below 4.5:1 (previously `brand-500` was `3.68:1`).
  - Added `--color-border-strong` (`#636d83`, **3.74:1** on background, **3.45:1** on surface, **3.13:1** on surface-hover) for interactive input and button boundaries to satisfy the 3:1 non-text contrast minimum.
- **ARIA 1.2 Validity, Semantics & Screen Readers (SC 1.1.1, 1.3.1, 2.4.2, 4.1.2, 4.1.3):**
  - Added dynamic `<title>` metadata via `generateMetadata` on `app/page.tsx` and `app/movies/[id]/page.tsx` with a template in `app/layout.tsx`.
  - Converted `TrendingGrid` to semantic `<ul>`/`<li>` so screen readers announce list length and allow list navigation.
  - Set `alt=""` on the poster `<Image>` inside `MovieCard`'s link so the movie title isn't announced twice, and `alt="{title} poster"` on the standalone detail page poster.
  - Replaced `aria-label` on generic `<span>` and `<dd>` elements (prohibited in ARIA 1.2) with `<span aria-hidden="true">★ …</span>` paired with `<span className="sr-only">Rated … out of 10</span>`.
  - Replaced `aria-disabled` on plain `<span>` in `Pagination` with valid `<a role="link" aria-disabled="true">`.
  - Added `role="status"` / `aria-busy="true"` loading announcements (`app/loading.tsx`, `app/movies/[id]/loading.tsx`, `SearchResultsSkeleton`), `role="status" aria-live="polite" aria-atomic="true"` for search result counts, and `role="alert"` for error regions.
  - Added descriptive `title` attributes on embedded YouTube `<iframe>` elements.
- **Motion Sensitivity (SC 2.3.3):**
  - Added a `@media (prefers-reduced-motion: reduce)` rule in `app/globals.css` and `motion-safe:` prefixes on pulse and hover-scale utilities.

---

## 5. Assumptions Made

- **API Contract Stability:** The real backend adheres strictly to the documented camelCase JSON shapes, `YYYY-MM-DD` dates, nullable fields, and `application/problem+json` error format.
- **Page Size:** The mock returns `12` items per page (within the contract's `"up to 20 per page"`), which divides evenly into the 2-, 3-, 4-, and 6-column responsive grid. The UI makes no assumption about a fixed page size and relies entirely on `page`, `totalPages`, and `totalResults` from the API.
- **External Media Hosts:** Poster/backdrop images continue to be served via `https://image.tmdb.org/t/p/...` (configured in `next.config.ts`), and YouTube videos via `https://www.youtube.com/embed/{key}`.
- **Environment Configuration:** `NEXT_PUBLIC_API_BASE_URL` includes the version prefix (e.g., `/api/mock/v1` or `/api/v1`) without a trailing slash.

---

## 6. Known Limitations & Deviations

- **Mock fallback for unmatched queries:** In `app/api/mock/v1/movies/search/route.ts`, any normal query that does not match fixture titles/overviews falls back to returning the full 30-movie fixture list across 3 pages so reviewers can test multi-page pagination with arbitrary terms, while `query=noresults` explicitly exercises the empty state. Against the real backend, unmatched queries naturally return `totalResults: 0`.
- **Duplicate `getMovieById` call on `/movies/[id]`:** Both `generateMetadata` and `MovieDetailPage` call `getMovieById(id)` with `cache: "no-store"`. Because per-request deduplication (such as `React.cache`) was not added, the movie detail endpoint is requested twice per navigation to `/movies/[id]`.
- **Automated testing scope:** Unit and route-handler tests (`vitest` + Testing Library, 7 files / 22 tests) cover component behavior, accessibility attributes, and mock API contract cases, but end-to-end browser tests (e.g., Playwright + `@axe-core/playwright`) are not included.
- **P3 stretch items omitted:** TV/series search and response caching/revalidation were intentionally left out of scope.
