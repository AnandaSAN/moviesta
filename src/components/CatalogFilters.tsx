"use client";

import { Check, SlidersHorizontal, X } from "lucide-react";
import { useLayoutEffect, useMemo, useState } from "react";
import { FilterMenu } from "@/components/FilterMenu";
import { ModalDialog } from "@/components/ModalDialog";
import {
  CatalogFilterState,
  countActiveFilters,
  matchesFilters,
  RATING_OPTIONS,
  titleDecade,
} from "@/lib/catalogFilters";
import { SortOption, Title } from "@/types/moviesta";

interface CatalogFiltersProps {
  /** Titles left after the text search, before any filter. */
  titles: Title[];
  /** Titles left after the search and every filter. */
  resultCount: number;
  filters: CatalogFilterState;
  onChange: (changes: Partial<CatalogFilterState>) => void;
  onToggleGenre: (genre: string) => void;
  onClear: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  /** Relevance only means something while there is a search query. */
  hasQuery: boolean;
}

interface Option {
  key: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
  /** Number of titles this option would leave. */
  count?: number;
}

const TYPE_OPTIONS: { value: CatalogFilterState["type"]; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "movie", label: "Film" },
  { value: "series", label: "Series" },
];

const SORT_LABELS: Record<SortOption, string> = {
  relevance: "Paling relevan",
  popular: "Terpopuler",
  newest: "Terbaru",
  rating: "Rating tertinggi",
  title: "Judul (A–Z)",
};

const decadeLabel = (decade: number) => `${decade}-an`;
const ratingLabel = (rating: number) => `Rating ${rating}+`;

function OptionChips({ options }: { options: Option[] }) {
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

function OptionList({ options }: { options: Option[] }) {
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

export function CatalogFilters({
  titles,
  resultCount,
  filters,
  onChange,
  onToggleGenre,
  onClear,
  sortBy,
  onSortChange,
  hasQuery,
}: CatalogFiltersProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const activeCount = countActiveFilters(filters);

  // Next.js keeps hidden pages mounted; without this the sheet is still open when coming back
  useLayoutEffect(() => () => setSheetOpen(false), []);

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

  const activeChips = [
    ...filters.genres.map((genre) => ({ label: genre, onRemove: () => onToggleGenre(genre) })),
    ...(filters.decade !== null
      ? [{ label: decadeLabel(filters.decade), onRemove: () => onChange({ decade: null }) }]
      : []),
    ...(filters.minRating !== null
      ? [{ label: ratingLabel(filters.minRating), onRemove: () => onChange({ minRating: null }) }]
      : []),
  ];

  const sheetSections = [
    { title: "Urutkan", options: sortOptions },
    { title: "Genre", options: genreOptions },
    { title: "Tahun rilis", options: decadeOptions },
    { title: "Rating", options: ratingOptions },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-start lg:gap-3">
        <div
          role="group"
          aria-label="Tipe konten"
          className="flex h-11 items-center rounded-full bg-panel p-1"
        >
          {TYPE_OPTIONS.map((option) => {
            const active = filters.type === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onChange({ type: option.value })}
                aria-pressed={active}
                className={`h-full rounded-full px-3 text-sm font-bold transition sm:px-5 ${
                  active ? "bg-white text-canvas" : "text-white/80 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-haspopup="dialog"
          className={`inline-flex h-11 items-center gap-2 rounded-full border bg-panel px-3.5 text-sm transition lg:hidden ${
            activeCount > 0 ? "border-white" : "border-white/20 hover:border-white/50"
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filter
          {activeCount > 0 && (
            <span className="min-w-5 rounded-full bg-white px-1.5 text-center text-xs font-bold leading-5 text-canvas">
              {activeCount}
            </span>
          )}
        </button>

        <div className="hidden flex-1 items-center gap-3 lg:flex">
          <FilterMenu
            label="Genre"
            activeCount={filters.genres.length}
            panelClassName="w-[30rem] p-4"
          >
            <OptionChips options={genreOptions} />
          </FilterMenu>
          <FilterMenu
            label="Tahun"
            activeCount={filters.decade !== null ? 1 : 0}
            panelClassName="w-52"
            closeOnSelect
          >
            <OptionList options={decadeOptions} />
          </FilterMenu>
          <FilterMenu
            label="Rating"
            activeCount={filters.minRating !== null ? 1 : 0}
            panelClassName="w-52"
            closeOnSelect
          >
            <OptionList options={ratingOptions} />
          </FilterMenu>
          <div className="ml-auto">
            <FilterMenu
              label={`Urutkan: ${SORT_LABELS[sortBy]}`}
              align="right"
              panelClassName="w-52"
              closeOnSelect
            >
              <OptionList options={sortOptions} />
            </FilterMenu>
          </div>
        </div>
      </div>

      {activeChips.length > 0 && (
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
      )}

      {sheetOpen && (
        <ModalDialog
          label="Filter dan urutan"
          onClose={() => setSheetOpen(false)}
          className="mx-auto mb-0 mt-auto max-h-[85dvh] w-full max-w-2xl rounded-t-2xl"
        >
          <div className="flex max-h-[85dvh] flex-col">
            <div className="flex shrink-0 items-center justify-between border-b border-white/15 py-3 pl-5 pr-3">
              <h2 className="text-lg font-bold">Filter</h2>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Tutup filter"
                className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain p-5">
              {sheetSections.map((section) => (
                <section key={section.title}>
                  <h3 className="mb-3 font-bold">{section.title}</h3>
                  <OptionChips options={section.options} />
                </section>
              ))}
            </div>
            <div className="flex shrink-0 gap-3 border-t border-white/15 p-4">
              <button
                type="button"
                onClick={onClear}
                disabled={activeCount === 0}
                className="rounded-full bg-panel px-6 py-3 text-sm font-bold transition enabled:hover:bg-panel-hover disabled:opacity-40"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="flex-1 rounded-full bg-primary px-6 py-3 text-sm font-bold transition hover:bg-primary-hover"
              >
                Tampilkan {resultCount} judul
              </button>
            </div>
          </div>
        </ModalDialog>
      )}
    </div>
  );
}
