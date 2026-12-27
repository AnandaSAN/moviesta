"use client";

import { Check, X } from "lucide-react";
import { useMemo } from "react";
import {
  CatalogFilterState,
  matchesFilters,
  RATING_OPTIONS,
  titleDecade,
} from "@/lib/catalogFilters";
import { SortOption, Title } from "@/types/moviesta";

export interface FilterControls {
  /** Titles left after the text search, before any filter. */
  titles: Title[];
  filters: CatalogFilterState;
  onChange: (changes: Partial<CatalogFilterState>) => void;
  onToggleGenre: (genre: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  /** Relevance only means something while there is a search query. */
  hasQuery?: boolean;
}

export interface Option {
  key: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
  /** Number of titles this option would leave. */
  count?: number;
}

export const SORT_LABELS: Record<SortOption, string> = {
  relevance: "Paling relevan",
  popular: "Terpopuler",
  newest: "Terbaru",
  rating: "Rating tertinggi",
  title: "Judul (A–Z)",
};

const decadeLabel = (decade: number) => `${decade}-an`;
const ratingLabel = (rating: number) => `Rating ${rating}+`;

/** Builds every filter option with the number of titles it would leave. */
export function useFilterOptions({
  titles,
  filters,
  onChange,
  onToggleGenre,
  sortBy,
  onSortChange,
  hasQuery = false,
}: FilterControls) {
  const counts = useMemo(() => {
    const countWith = (changes: Partial<CatalogFilterState>) =>
      titles.filter((item) => matchesFilters(item, { ...filters, ...changes })).length;

    const genres = new Set([...titles.flatMap((item) => item.genres), ...filters.genres]);
    const decades = new Set([...titles.map(titleDecade), filters.decade]);
    return {
      genres: [...genres]
        .sort((a, b) => a.localeCompare(b))
        .map((genre) => ({
          genre,
          count: countWith({ genres: [...new Set([...filters.genres, genre])] }),
        })),
      decades: [...decades]
        .filter((decade) => decade !== null)
        .sort((a, b) => b - a)
        .map((decade) => ({ decade, count: countWith({ decade }) })),
      ratings: RATING_OPTIONS.map((minRating) => ({ minRating, count: countWith({ minRating }) })),
    };
  }, [titles, filters]);

  const genreOptions: Option[] = counts.genres.map(({ genre, count }) => ({
    key: genre,
    label: genre,
    selected: filters.genres.includes(genre),
    onSelect: () => onToggleGenre(genre),
    count,
  }));

  const decadeOptions: Option[] = [
    {
      key: "all",
      label: "Semua tahun",
      selected: filters.decade === null,
      onSelect: () => onChange({ decade: null }),
    },
    ...counts.decades.map(({ decade, count }) => ({
      key: String(decade),
      label: decadeLabel(decade),
      selected: filters.decade === decade,
      onSelect: () => onChange({ decade }),
      count,
    })),
  ];

  const ratingOptions: Option[] = [
    {
      key: "all",
      label: "Semua rating",
      selected: filters.minRating === null,
      onSelect: () => onChange({ minRating: null }),
    },
    ...counts.ratings.map(({ minRating, count }) => ({
      key: String(minRating),
      label: `${minRating} ke atas`,
      selected: filters.minRating === minRating,
      onSelect: () => onChange({ minRating }),
      count,
    })),
  ];

  const sortOptions: Option[] = (Object.keys(SORT_LABELS) as SortOption[])
    .filter((sort) => sort !== "relevance" || hasQuery)
    .map((sort) => ({
      key: sort,
      label: SORT_LABELS[sort],
      selected: sortBy === sort,
      onSelect: () => onSortChange(sort),
    }));

  return { genreOptions, decadeOptions, ratingOptions, sortOptions };
}

export function OptionChips({ options }: { options: Option[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          onClick={option.onSelect}
          aria-pressed={option.selected}
          disabled={option.count === 0 && !option.selected}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
            option.selected
              ? "bg-white font-bold text-canvas hover:bg-white/90"
              : "bg-panel enabled:hover:bg-panel-hover"
          }`}
        >
          {option.label}
          {option.count !== undefined && (
            <span className={option.selected ? "text-canvas/70" : "text-white/60"}>
              {option.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function OptionList({ options }: { options: Option[] }) {
  return (
    <div className="p-2">
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          onClick={option.onSelect}
          aria-pressed={option.selected}
          disabled={option.count === 0 && !option.selected}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition enabled:hover:bg-panel disabled:cursor-not-allowed disabled:opacity-40 ${
            option.selected ? "font-bold" : ""
          }`}
        >
          <Check className={`h-4 w-4 shrink-0 ${option.selected ? "" : "invisible"}`} />
          {option.label}
          {option.count !== undefined && (
            <span className="ml-auto font-normal text-white/60">{option.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}

interface ActiveFilterChipsProps
  extends Pick<FilterControls, "filters" | "onChange" | "onToggleGenre"> {
  /** Set to show the chosen order as a chip too. */
  sort?: { label: string; onRemove: () => void };
  onClear: () => void;
}

/** The filters in use, each removable on its own. */
export function ActiveFilterChips({
  filters,
  onChange,
  onToggleGenre,
  sort,
  onClear,
}: ActiveFilterChipsProps) {
  const activeChips = [
    ...filters.genres.map((genre) => ({ label: genre, onRemove: () => onToggleGenre(genre) })),
    ...(filters.decade !== null
      ? [{ label: decadeLabel(filters.decade), onRemove: () => onChange({ decade: null }) }]
      : []),
    ...(filters.minRating !== null
      ? [{ label: ratingLabel(filters.minRating), onRemove: () => onChange({ minRating: null }) }]
      : []),
    ...(sort ? [sort] : []),
  ];

  if (activeChips.length === 0) return null;

  return (
    <div role="group" aria-label="Filter aktif" className="flex flex-wrap items-center gap-2">
      {activeChips.map((chip) => (
        <button
          key={chip.label}
          type="button"
          onClick={chip.onRemove}
          aria-label={`Hapus filter ${chip.label}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/40 py-1.5 pl-4 pr-3 text-sm transition hover:border-white hover:bg-white/10"
        >
          {chip.label}
          <X className="h-4 w-4 text-white/70" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="px-3 py-1.5 text-sm text-white/70 underline-offset-4 transition hover:text-white hover:underline"
      >
        Hapus semua
      </button>
    </div>
  );
}
