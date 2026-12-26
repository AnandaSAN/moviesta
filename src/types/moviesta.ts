export type ContentType = "movie" | "series";

export interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  duration: string;
  synopsis: string;
}

export interface Season {
  seasonNumber: number;
  title?: string;
  episodes: Episode[];
}

export interface Title {
  id: string;
  title: string;
  type: ContentType;
  synopsis: string;
  posterUrl: string;
  backdropUrl: string;
  genres: string[];
  releaseYear: number;
  rating: number; // 0.0 - 10.0
  duration?: string;
  cast: string[];
  featured: boolean;
  popularity: number; // 1 - 100
  seasons?: Season[];
  createdAt?: string;
}

export interface WatchEntry {
  id: string;
  progress: number; // 1 - 99 (percent)
  season?: number;
  episode?: number;
}

export type SortOption = "popular" | "newest" | "rating" | "title";

export interface TitleFormValues {
  title: string;
  type: ContentType;
  synopsis: string;
  posterUrl: string;
  backdropUrl: string;
  genres: string[];
  releaseYear: number;
  rating: number;
  duration: string;
  cast: string[];
  featured: boolean;
  popularity: number;
  seasons?: Season[];
}
