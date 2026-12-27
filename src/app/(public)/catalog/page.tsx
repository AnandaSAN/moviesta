"use client";

import { Film } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { CatalogFilters } from "@/components/CatalogFilters";
import { EmptyState } from "@/components/EmptyState";
import { MovieCard } from "@/components/MovieCard";
import { PosterGridSkeleton } from "@/components/PosterGridSkeleton";
import { SearchBar } from "@/components/SearchBar";
import { useMoviesta } from "@/context/MoviestaContext";
import {
  countActiveFilters,
  defaultSort,
  matchesFilters,
  parseFilters,
  parseSort,
  sortTitles,
} from "@/lib/catalogFilters";
import { changeFilters, clearFilters, replaceParams, toggleGenre } from "@/lib/filterUrl";
import { searchCatalog } from "@/lib/search";

const QUERY_DEBOUNCE_MS = 300;

const HEADINGS = { all: "Film & Series", movie: "Film", series: "Series" };

function CatalogContent() {
  const searchParams = useSearchParams();
  const { titles, isHydrated, isLoadingTitles } = useMoviesta();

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

  // The URL is the source of truth for filters, so they survive back and can be shared
  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
  const sortBy = parseSort(searchParams, query);
  const trimmedQuery = query.trim();

  const foundTitles = useMemo(
    () => searchCatalog(titles, query).map((match) => match.item),
    [titles, query]
  );
  const results = useMemo(
    () =>
      sortTitles(
        foundTitles.filter((item) => matchesFilters(item, filters)),
        sortBy
      ),
    [foundTitles, filters, sortBy]
  );

  const hasFilters = countActiveFilters(filters) > 0;

  return (
    <div className="public-container space-y-8 pb-20 pt-8 lg:pt-12">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold lg:text-4xl">{HEADINGS[filters.type]}</h1>
        <div className="w-full md:w-96">
          <SearchBar
            value={query}
            onChange={handleQueryChange}
            placeholder="Cari judul, pemeran, atau genre..."
          />
        </div>
      </div>

      <CatalogFilters
        titles={foundTitles}
        resultCount={results.length}
        filters={filters}
        onChange={changeFilters}
        onToggleGenre={toggleGenre}
        onClear={clearFilters}
        sortBy={sortBy}
        onSortChange={(sort) => replaceParams({ sort: sort === defaultSort(query) ? null : sort })}
        hasQuery={trimmedQuery !== ""}
      />

      {!isHydrated || (isLoadingTitles && titles.length === 0) ? (
        <PosterGridSkeleton count={10} />
      ) : results.length === 0 ? (
        <EmptyState
          icon={Film}
          title={
            trimmedQuery ? `Tidak ada hasil untuk "${trimmedQuery}"` : "Tidak ada judul yang cocok"
          }
          description={
            hasFilters
              ? "Coba kurangi filter yang sedang aktif."
              : "Coba kata kunci lain, misalnya nama pemeran atau genre."
          }
        >
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full bg-primary px-6 py-2.5 font-bold transition hover:bg-primary-hover"
            >
              Hapus filter
            </button>
          )}
          {filters.type !== "all" && (
            <button
              type="button"
              onClick={() => changeFilters({ type: "all" })}
              className="rounded-full bg-panel px-6 py-2.5 font-bold transition hover:bg-panel-hover"
            >
              Cari di film dan series
            </button>
          )}
          {trimmedQuery && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              className="rounded-full bg-panel px-6 py-2.5 font-bold transition hover:bg-panel-hover"
            >
              Hapus kata kunci
            </button>
          )}
        </EmptyState>
      ) : (
        <div>
          <p role="status" className="mb-4 text-sm text-white/70">
            {results.length} judul{trimmedQuery && ` untuk "${trimmedQuery}"`}
          </p>
          <div className="poster-grid">
            {results.map((item) => (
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
