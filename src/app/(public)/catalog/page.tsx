"use client";

import { Film } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { CatalogFilters } from "@/components/CatalogFilters";
import { MovieCard } from "@/components/MovieCard";
import { SearchBar } from "@/components/SearchBar";
import { ALL_GENRES } from "@/data/titles";
import { useMoviesta } from "@/context/MoviestaContext";
import { ContentType, SortOption } from "@/types/moviesta";

function CatalogContent() {
  const searchParams = useSearchParams();
  const { titles, isHydrated } = useMoviesta();

  const initialQuery = searchParams.get("q") || "";
  const initialTypeParam = searchParams.get("type");
  const initialType: "all" | ContentType =
    initialTypeParam === "movie" || initialTypeParam === "series"
      ? initialTypeParam
      : "all";
  const initialGenre = searchParams.get("genre") || "all";
  const initialSortParam = searchParams.get("sort");
  const initialSort: SortOption =
    initialSortParam === "newest" ||
    initialSortParam === "rating" ||
    initialSortParam === "title"
      ? initialSortParam
      : "popular";

  const [query, setQuery] = useState(initialQuery);
  const [selectedType, setSelectedType] = useState<"all" | ContentType>(initialType);
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);

  const availableGenres = useMemo(() => {
    const set = new Set<string>(ALL_GENRES);
    titles.forEach((t) => t.genres.forEach((g) => set.add(g)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [titles]);

  const filteredTitles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = titles.filter((item) => {
      const matchesQuery =
        !normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery);
      const matchesType =
        selectedType === "all" || item.type === selectedType;
      const matchesGenre =
        selectedGenre === "all" ||
        item.genres.some((g) => g.toLowerCase() === selectedGenre.toLowerCase());

      return matchesQuery && matchesType && matchesGenre;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "newest") {
        return b.releaseYear - a.releaseYear || b.rating - a.rating;
      }
      if (sortBy === "rating") {
        return b.rating - a.rating;
      }
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      return b.popularity - a.popularity;
    });
  }, [titles, query, selectedType, selectedGenre, sortBy]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedType !== "all" ||
    selectedGenre !== "all" ||
    sortBy !== "popular";

  const handleReset = () => {
    setQuery("");
    setSelectedType("all");
    setSelectedGenre("all");
    setSortBy("popular");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Katalog Film &amp; Series
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Temukan tontonan favorit Anda dengan pencarian serta kombinasi filter genre
            dan tipe konten.
          </p>
        </div>
        <div className="w-full md:w-80">
          <SearchBar value={query} onChange={setQuery} />
        </div>
      </div>

      <CatalogFilters
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
        sortBy={sortBy}
        onSortChange={setSortBy}
        genres={availableGenres}
        hasActiveFilters={hasActiveFilters}
        onReset={handleReset}
      />

      {!isHydrated ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div
              key={idx}
              className="aspect-[2/3] animate-pulse rounded-xl bg-[#121722]"
            />
          ))}
        </div>
      ) : filteredTitles.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-[#121722]/70 px-6 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/10 text-rose-400">
            <Film className="h-7 w-7" />
          </div>
          <h2 className="text-lg font-semibold text-white">
            Tidak ada judul yang cocok
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            Coba ubah kata kunci pencarian atau reset filter tipe dan genre yang sedang
            aktif.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400"
            >
              Reset Semua Filter
            </button>
          )}
        </div>
      ) : (
        <>
          <p className="text-xs font-medium text-slate-400">
            Menampilkan <span className="text-white">{filteredTitles.length}</span> judul
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredTitles.map((item) => (
              <MovieCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function CatalogWithKey() {
  const searchParams = useSearchParams();
  return <CatalogContent key={searchParams.toString()} />;
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="h-10 w-64 animate-pulse rounded-lg bg-[#121722]" />
        </div>
      }
    >
      <CatalogWithKey />
    </Suspense>
  );
}
