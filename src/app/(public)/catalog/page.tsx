"use client";

import { Film } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { CatalogFilters } from "@/components/CatalogFilters";
import { EmptyState } from "@/components/EmptyState";
import { MovieCard } from "@/components/MovieCard";
import { PosterGridSkeleton } from "@/components/PosterGridSkeleton";
import { SearchBar } from "@/components/SearchBar";
import { ALL_GENRES } from "@/data/titles";
import { useMoviesta } from "@/context/MoviestaContext";
import { ContentType, SortOption } from "@/types/moviesta";

const QUERY_DEBOUNCE_MS = 300;

/** Updates filters in the URL without a navigation; useSearchParams picks up the change. */
function replaceParams(changes: Record<string, string | null>) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const search = params.toString();
  window.history.replaceState(
    null,
    "",
    search ? `${window.location.pathname}?${search}` : window.location.pathname
  );
}

function CatalogContent() {
  const searchParams = useSearchParams();
  const { titles, isHydrated } = useMoviesta();

  // The URL is the source of truth for filters, so they survive back and can be shared
  const typeParam = searchParams.get("type");
  const selectedType: "all" | ContentType =
    typeParam === "movie" || typeParam === "series" ? typeParam : "all";
  const genreParam = searchParams.get("genre");
  const sortParam = searchParams.get("sort");
  const sortBy: SortOption =
    sortParam === "newest" || sortParam === "rating" || sortParam === "title"
      ? sortParam
      : "popular";

  // Typing stays local and reaches the URL after a short pause
  const urlQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const [seenUrlQuery, setSeenUrlQuery] = useState(urlQuery);
  const debounceRef = useRef<number | undefined>(undefined);

  if (urlQuery !== seenUrlQuery) {
    setSeenUrlQuery(urlQuery);
    if (urlQuery !== query.trim()) setQuery(urlQuery);
  }

  useEffect(() => () => window.clearTimeout(debounceRef.current), []);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(
      () => replaceParams({ q: value.trim() }),
      QUERY_DEBOUNCE_MS
    );
  };

  const availableGenres = useMemo(() => {
    const set = new Set<string>(ALL_GENRES);
    titles.forEach((t) => t.genres.forEach((g) => set.add(g)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [titles]);

  const selectedGenre =
    availableGenres.find((g) => g.toLowerCase() === genreParam?.toLowerCase()) ?? "all";

  const filteredTitles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return titles
      .filter(
        (item) =>
          (!normalizedQuery || item.title.toLowerCase().includes(normalizedQuery)) &&
          (selectedType === "all" || item.type === selectedType) &&
          (selectedGenre === "all" || item.genres.includes(selectedGenre))
      )
      .sort((a, b) => {
        if (sortBy === "newest") {
          return b.releaseYear - a.releaseYear || b.rating - a.rating;
        }
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "title") return a.title.localeCompare(b.title);
        return b.popularity - a.popularity;
      });
  }, [titles, query, selectedType, selectedGenre, sortBy]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedType !== "all" ||
    selectedGenre !== "all" ||
    sortBy !== "popular";

  const handleReset = () => {
    window.clearTimeout(debounceRef.current);
    setQuery("");
    replaceParams({ q: null, type: null, genre: null, sort: null });
  };

  const heading =
    selectedType === "movie" ? "Film" : selectedType === "series" ? "Series" : "Film & Series";

  return (
    <div className="public-container space-y-8 pb-20 pt-8 lg:pt-12">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold lg:text-4xl">{heading}</h1>
        <div className="w-full md:w-96">
          <SearchBar
            value={query}
            onChange={handleQueryChange}
            inputClassName="rounded-full border-white/20 bg-panel placeholder:text-white/60 focus:border-white"
          />
        </div>
      </div>

      <CatalogFilters
        selectedType={selectedType}
        onTypeChange={(type) => replaceParams({ type: type === "all" ? null : type })}
        selectedGenre={selectedGenre}
        onGenreChange={(genre) => replaceParams({ genre: genre === "all" ? null : genre })}
        sortBy={sortBy}
        onSortChange={(sort) => replaceParams({ sort: sort === "popular" ? null : sort })}
        genres={availableGenres}
        hasActiveFilters={hasActiveFilters}
        onReset={handleReset}
      />

      {!isHydrated ? (
        <PosterGridSkeleton count={10} />
      ) : filteredTitles.length === 0 ? (
        <EmptyState
          icon={Film}
          title="Tidak ada judul yang cocok"
          description="Coba ubah kata kunci atau reset filter yang sedang aktif."
        >
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="rounded-full bg-primary px-6 py-2.5 font-bold transition hover:bg-primary-hover"
            >
              Reset Semua Filter
            </button>
          )}
        </EmptyState>
      ) : (
        <div>
          <p role="status" className="mb-4 text-sm text-white/70">
            {filteredTitles.length} judul
          </p>
          <div className="poster-grid">
            {filteredTitles.map((item) => (
              <MovieCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="public-container pb-20 pt-8 lg:pt-12">
          <PosterGridSkeleton count={10} />
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
