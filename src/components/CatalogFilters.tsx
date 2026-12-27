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

const TYPE_OPTIONS: { value: "all" | ContentType; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "movie", label: "Film" },
  { value: "series", label: "Series" },
];

const SELECT_CLASS =
  "rounded-full border border-white/20 bg-panel px-4 py-2.5 text-sm text-white transition hover:border-white/50";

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
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
      <div className="flex items-center gap-2" role="group" aria-label="Filter tipe konten">
        {TYPE_OPTIONS.map((option) => {
          const active = selectedType === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onTypeChange(option.value)}
              aria-pressed={active}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                active
                  ? "bg-primary hover:bg-primary-hover"
                  : "bg-panel text-white/80 hover:bg-panel-hover hover:text-white"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select
          aria-label="Genre"
          value={selectedGenre}
          onChange={(e) => onGenreChange(e.target.value)}
          className={SELECT_CLASS}
        >
          <option value="all">Semua Genre</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>

        <select
          aria-label="Urutkan"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className={SELECT_CLASS}
        >
          <option value="popular">Terpopuler</option>
          <option value="newest">Terbaru</option>
          <option value="rating">Rating Tertinggi</option>
          <option value="title">Judul (A–Z)</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2.5 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
