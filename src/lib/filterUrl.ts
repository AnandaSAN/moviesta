import { CatalogFilterState, parseFilters } from "@/lib/catalogFilters";

/** Updates filters in the URL without a navigation; useSearchParams picks up the change. */
export function replaceParams(changes: Record<string, string | string[] | null>) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(changes)) {
    params.delete(key);
    for (const entry of [value ?? []].flat()) {
      if (entry) params.append(key, entry);
    }
  }
  const search = params.toString();
  window.history.replaceState(
    null,
    "",
    search ? `${window.location.pathname}?${search}` : window.location.pathname
  );
}

export function changeFilters({ type, genres, decade, minRating }: Partial<CatalogFilterState>) {
  replaceParams({
    ...(type !== undefined && { type: type === "all" ? null : type }),
    ...(genres !== undefined && { genre: genres }),
    ...(decade !== undefined && { decade: decade === null ? null : String(decade) }),
    ...(minRating !== undefined && { rating: minRating === null ? null : String(minRating) }),
  });
}

export function toggleGenre(genre: string) {
  // Read the URL rather than the last render, so quick taps do not undo each other
  const { genres } = parseFilters(new URLSearchParams(window.location.search));
  changeFilters({
    genres: genres.includes(genre) ? genres.filter((item) => item !== genre) : [...genres, genre],
  });
}

export const clearFilters = () => changeFilters({ genres: [], decade: null, minRating: null });
