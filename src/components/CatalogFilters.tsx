"use client";

import { RotateCcw } from "lucide-react";
import { ContentType, SortOption } from "@/types/moviesta";

interface CatalogFiltersProps {
  selectedType: "all" | ContentType;
  onTypeChange: (type: "all" | ContentType) => void;
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  genres: string[];
  hasActiveFilters: boolean;
  onReset: () => void;
}

export function CatalogFilters({
  selectedType,
  onTypeChange,
  selectedGenre,
  onGenreChange,
  sortBy,
  onSortChange,
  genres,
  hasActiveFilters,
  onReset,
}: CatalogFiltersProps) {
  const typeOptions: { value: "all" | ContentType; label: string }[] = [
    { value: "all", label: "Semua" },
    { value: "movie", label: "Film" },
    { value: "series", label: "Series" },
  ];

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-[#121722] p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      {/* Type filter tabs */}
      <div className="flex items-center gap-2" role="group" aria-label="Filter tipe konten">
        {typeOptions.map((option) => {
          const active = selectedType === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onTypeChange(option.value)}
              aria-pressed={active}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "bg-rose-500 text-white shadow-md shadow-rose-500/25"
                  : "bg-[#19202e] text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Genre & Sort selects */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label htmlFor="filter-genre" className="text-xs font-medium text-slate-400">
            Genre:
          </label>
          <select
            id="filter-genre"
            value={selectedGenre}
            onChange={(e) => onGenreChange(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#19202e] px-3 py-2 text-xs font-medium text-white focus:border-rose-500 focus:outline-none sm:text-sm"
          >
            <option value="all">Semua Genre</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-by" className="text-xs font-medium text-slate-400">
            Urutkan:
          </label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="rounded-lg border border-slate-700 bg-[#19202e] px-3 py-2 text-xs font-medium text-white focus:border-rose-500 focus:outline-none sm:text-sm"
          >
            <option value="popular">Terpopuler</option>
            <option value="newest">Terbaru</option>
            <option value="rating">Rating Tertinggi</option>
            <option value="title">Judul (A–Z)</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-transparent px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-rose-500/50 hover:text-rose-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
}
