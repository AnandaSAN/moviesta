import "server-only";
import { cacheLife } from "next/cache";
import { GENRE_LABELS } from "@/data/genres";
import { Episode, SearchResult, Title, TitleDetail } from "@/types/moviesta";

const API_URL = "https://api.themoviedb.org/3";
const MAX_RETRIES = 4;
const NEW_EPISODE_DAYS = 14;
const DAY_MS = 24 * 60 * 60 * 1000;

interface TmdbVideo {
  key: string;
  site: string;
  type: string;
  official: boolean;
  iso_639_1: string;
}

interface TmdbDetail {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  original_language: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  genres: { id: number }[];
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  popularity: number;
  adult: boolean;
  runtime?: number;
  seasons?: { season_number: number; name: string; episode_count: number }[];
  last_episode_to_air?: { air_date: string | null } | null;
  videos: { results: TmdbVideo[] };
  translations: { translations: { iso_639_1: string; data: { overview?: string } }[] };
  credits?: { cast: { name: string }[] };
  aggregate_credits?: { cast: { name: string }[] };
  release_dates?: {
    results: { iso_3166_1: string; release_dates: { certification: string }[] }[];
  };
  content_ratings?: { results: { iso_3166_1: string; rating: string }[] };
}

interface TmdbListItem {
  id: number;
  media_type: string;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  poster_path: string | null;
  adult: boolean;
}

interface TmdbSeason {
  episodes: {
    episode_number: number;
    name: string;
    overview: string;
    runtime: number | null;
    still_path: string | null;
  }[];
}

/** Returns null for 404 and throws on any other failure, so failures are never cached. */
async function tmdb<T>(path: string, params: Record<string, string> = {}): Promise<T | null> {
  const token = process.env.TMDB_ACCESS_TOKEN;
  if (!token) {
    throw new Error("TMDB_ACCESS_TOKEN belum diatur. Tambahkan ke .env.local.");
  }

  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`${API_URL}${path}?${new URLSearchParams(params)}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
    if (response.ok) return response.json();
    if (response.status === 404) return null;

    const canRetry = response.status === 429 || response.status >= 500;
    if (!canRetry || attempt === MAX_RETRIES) {
      throw new Error(`TMDB membalas ${response.status} untuk ${path}`);
    }
    const waitSeconds = Number(response.headers.get("retry-after")) || 2 ** attempt;
    await new Promise((resolve) => setTimeout(resolve, waitSeconds * 1000));
  }
}

function parseTitleId(id: string): { kind: "movie" | "tv"; tmdbId: string } | null {
  const match = /^(movie|tv)-(\d{1,9})$/.exec(id);
  return match ? { kind: match[1] as "movie" | "tv", tmdbId: match[2] } : null;
}

function formatMinutes(minutes: number | null | undefined): string | undefined {
  if (!minutes) return undefined;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && `${hours}j`, rest && `${rest}m`].filter(Boolean).join(" ");
}

function pickTrailer(videos: TmdbVideo[]): string | undefined {
  const score = (video: TmdbVideo) =>
    (video.type === "Trailer" ? 4 : 0) +
    (video.official ? 2 : 0) +
    (video.iso_639_1 === "id" || video.iso_639_1 === "en" ? 1 : 0);
  return videos
    .filter((v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser"))
    .sort((a, b) => score(b) - score(a))[0]?.key;
}

function pickCertification(detail: TmdbDetail): string | undefined {
  const byCountry = new Map<string, string | undefined>();
  detail.release_dates?.results.forEach((entry) =>
    byCountry.set(
      entry.iso_3166_1,
      entry.release_dates.find((release) => release.certification)?.certification
    )
  );
  detail.content_ratings?.results.forEach((entry) =>
    byCountry.set(entry.iso_3166_1, entry.rating)
  );
  return byCountry.get("ID") || byCountry.get("US") || undefined;
}

export async function getTitleDetail(id: string): Promise<TitleDetail | null> {
  "use cache";
  cacheLife("days");

  const parsed = parseTitleId(id);
  if (!parsed) return null;
  const isMovie = parsed.kind === "movie";

  const detail = await tmdb<TmdbDetail>(`/${parsed.kind}/${parsed.tmdbId}`, {
    language: "en-US",
    append_to_response: isMovie
      ? "credits,videos,translations,release_dates"
      : "aggregate_credits,videos,translations,content_ratings",
    include_video_language: "id,en,ja,ko,null",
  });
  if (!detail || detail.adult) return null;

  // English titles are what Indonesian releases use, except for Indonesian productions
  const originalTitle = detail.original_title ?? detail.original_name ?? "";
  const name =
    detail.original_language === "id" ? originalTitle : (detail.title ?? detail.name ?? originalTitle);
  const indonesianOverview = detail.translations.translations.find(
    (translation) => translation.iso_639_1 === "id"
  )?.data.overview;

  const seasons = (detail.seasons ?? []).filter(
    (season) => season.season_number > 0 && season.episode_count > 0
  );
  const lastAired = detail.last_episode_to_air?.air_date;
  const cast = (detail.credits ?? detail.aggregate_credits)?.cast ?? [];

  const title: Title = {
    id,
    title: name,
    type: isMovie ? "movie" : "series",
    synopsis: indonesianOverview || detail.overview || "Sinopsis belum tersedia.",
    posterPath: detail.poster_path,
    backdropPath: detail.backdrop_path,
    genres: [...new Set(detail.genres.flatMap((genre) => GENRE_LABELS[genre.id] ?? []))],
    releaseDate: detail.release_date ?? detail.first_air_date ?? "",
    rating: detail.vote_average,
    popularity: detail.popularity,
    duration: isMovie
      ? formatMinutes(detail.runtime)
      : seasons.length > 0
        ? `${seasons.length} Season`
        : undefined,
    certification: pickCertification(detail),
    hasNewEpisode:
      !!lastAired && Math.abs(Date.now() - Date.parse(lastAired)) < NEW_EPISODE_DAYS * DAY_MS,
    trailerKey: pickTrailer(detail.videos.results),
  };

  return {
    title,
    cast: cast.slice(0, 6).map((person) => person.name),
    seasons: seasons.map((season) => ({
      seasonNumber: season.season_number,
      name: season.name,
    })),
  };
}

/** Loads several titles; one failing request does not take the others down. */
export async function getTitles(ids: string[]): Promise<{ titles: Title[]; notFound: string[] }> {
  const results = await Promise.allSettled(ids.map((id) => getTitleDetail(id)));
  const titles: Title[] = [];
  const notFound: string[] = [];
  results.forEach((result, index) => {
    if (result.status === "rejected") return;
    if (result.value) titles.push(result.value.title);
    else notFound.push(ids[index]);
  });

  const failure = results.find((result) => result.status === "rejected");
  if (failure && titles.length === 0) throw failure.reason;
  return { titles, notFound };
}

export async function getSeasonEpisodes(
  id: string,
  seasonNumber: number
): Promise<Episode[] | null> {
  "use cache";
  cacheLife("days");

  const parsed = parseTitleId(id);
  if (parsed?.kind !== "tv" || !Number.isInteger(seasonNumber) || seasonNumber < 1) return null;

  const path = `/tv/${parsed.tmdbId}/season/${seasonNumber}`;
  const [english, indonesian] = await Promise.all([
    tmdb<TmdbSeason>(path, { language: "en-US" }),
    tmdb<TmdbSeason>(path, { language: "id-ID" }),
  ]);
  if (!english) return null;

  const overviews = new Map(
    indonesian?.episodes.map((episode) => [episode.episode_number, episode.overview])
  );
  return english.episodes.map((episode) => ({
    episodeNumber: episode.episode_number,
    title: episode.name,
    synopsis: overviews.get(episode.episode_number) || episode.overview,
    duration: formatMinutes(episode.runtime),
    stillPath: episode.still_path,
  }));
}

/** An empty query returns what is trending this week. */
export async function searchTitles(query: string): Promise<SearchResult[]> {
  "use cache";
  cacheLife("hours");

  const data = await tmdb<{ results: TmdbListItem[] }>(
    query ? "/search/multi" : "/trending/all/week",
    query
      ? { query, language: "en-US", include_adult: "false" }
      : { language: "en-US" }
  );

  return (data?.results ?? [])
    .filter((item) => (item.media_type === "movie" || item.media_type === "tv") && !item.adult)
    .map((item) => ({
      id: `${item.media_type}-${item.id}`,
      title: item.title ?? item.name ?? "",
      type: item.media_type === "movie" ? "movie" : "series",
      releaseDate: item.release_date ?? item.first_air_date ?? "",
      rating: item.vote_average,
      posterPath: item.poster_path,
    }));
}
