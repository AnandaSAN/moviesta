import { ALL_GENRES } from "@/data/genres";
import { ContentType, SortOption, Title } from "@/types/moviesta";

export interface CatalogFilterState {
  type: "all" | ContentType;
  /** A title must have all of these. */
  genres: string[];
  /** First year of the decade, e.g. 2020. */
  decade: number | null;
  minRating: number | null;
}

export const RATING_OPTIONS = [6, 7, 8];

const SORT_OPTIONS: SortOption[] = ["relevance", "popular", "newest", "rating", "title"];

type Params = Pick<URLSearchParams, "get" | "getAll">;

/** Reads filters from the URL and ignores values the catalog does not know. */
export function parseFilters(params: Params): CatalogFilterState {
  const type = params.get("type");
  const requestedGenres = params.getAll("genre").map((genre) => genre.toLowerCase());
  const decade = Number(params.get("decade"));
  const minRating = Number(params.get("rating"));

  return {
    type: type === "movie" || type === "series" ? type : "all",
    genres: ALL_GENRES.filter((genre) => requestedGenres.includes(genre.toLowerCase())),
    decade: Number.isInteger(decade) && decade >= 1900 && decade % 10 === 0 ? decade : null,
    minRating: RATING_OPTIONS.includes(minRating) ? minRating : null,
  };
}

export function defaultSort(query: string): SortOption {
  return query.trim() ? "relevance" : "popular";
}

export function parseSort(params: Params, query: string): SortOption {
  const sort = SORT_OPTIONS.find((option) => option === params.get("sort"));
  return !sort || sort === "relevance" ? defaultSort(query) : sort;
}

/** Type is left out: it is the page the visitor is on, not a filter to clear. */
export function countActiveFilters(filters: CatalogFilterState): number {
  return (
    filters.genres.length + (filters.decade !== null ? 1 : 0) + (filters.minRating !== null ? 1 : 0)
  );
}

export function titleDecade(item: Title): number | null {
  const year = Number(item.releaseDate.slice(0, 4));
  return year ? Math.floor(year / 10) * 10 : null;
}

export function matchesFilters(item: Title, filters: CatalogFilterState): boolean {
  return (
    (filters.type === "all" || item.type === filters.type) &&
    filters.genres.every((genre) => item.genres.includes(genre)) &&
    (filters.decade === null || titleDecade(item) === filters.decade) &&
    // Rounded like the rating on the card, so a title shown as 8.0 counts as 8
    (filters.minRating === null || Math.round(item.rating * 10) / 10 >= filters.minRating)
  );
}

/** "relevance" keeps the order the search returned. */
export function sortTitles<T extends Title>(titles: T[], sort: SortOption): T[] {
  if (sort === "relevance") return titles;
  return [...titles].sort((a, b) => {
    if (sort === "newest") return b.releaseDate.localeCompare(a.releaseDate);
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "title") return a.title.localeCompare(b.title);
    return b.popularity - a.popularity;
  });
}
