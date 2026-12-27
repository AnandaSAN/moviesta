export type ContentType = "movie" | "series";

/** Catalog entry built from TMDB data. `id` carries the TMDB kind, e.g. "movie-27205" or "tv-1396". */
export interface Title {
  id: string;
  title: string;
  type: ContentType;
  synopsis: string;
  posterPath: string | null;
  backdropPath: string | null;
  genres: string[];
  cast: string[]; // main actors only
  releaseDate: string; // YYYY-MM-DD, empty when unknown
  rating: number; // 0.0 - 10.0, 0 when not rated yet
  popularity: number;
  duration?: string;
  certification?: string;
  hasNewEpisode: boolean;
  trailerKey?: string; // YouTube video id
}

export interface CatalogTitle extends Title {
  featured: boolean;
}

export interface SeasonSummary {
  seasonNumber: number;
  name: string;
}

export interface Episode {
  episodeNumber: number;
  title: string;
  synopsis: string;
  duration?: string;
  stillPath: string | null;
}

export interface TitleDetail {
  title: Title;
  seasons: SeasonSummary[];
}

export interface SearchResult {
  id: string;
  title: string;
  type: ContentType;
  releaseDate: string;
  rating: number;
  posterPath: string | null;
}

/** What the admin curates. Only ids are stored; the data itself always comes from TMDB. */
export interface CurationItem {
  id: string;
  featured: boolean;
}

export interface WatchEntry {
  id: string;
  progress: number; // 1 - 99 (percent)
}

export type SortOption = "relevance" | "popular" | "newest" | "rating" | "title";
