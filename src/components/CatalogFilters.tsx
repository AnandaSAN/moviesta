"use client";

import { SlidersHorizontal } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { FilterDialog } from "@/components/FilterDialog";
import { FilterMenu } from "@/components/FilterMenu";
import {
  ActiveFilterChips,
  FilterControls,
  OptionChips,
  OptionList,
  SORT_LABELS,
  useFilterOptions,
} from "@/components/filterOptions";
import { CatalogFilterState, countActiveFilters } from "@/lib/catalogFilters";

interface CatalogFiltersProps extends FilterControls {
  /** Titles left after the search and every filter. */
  resultCount: number;
  onClear: () => void;
}

const TYPE_OPTIONS: { value: CatalogFilterState["type"]; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "movie", label: "Film" },
  { value: "series", label: "Series" },
];

export function CatalogFilters({ resultCount, onClear, ...controls }: CatalogFiltersProps) {
  const { filters, onChange, onToggleGenre, sortBy } = controls;
  const { genreOptions, decadeOptions, ratingOptions, sortOptions } = useFilterOptions(controls);
  const [sheetOpen, setSheetOpen] = useState(false);
  const activeCount = countActiveFilters(filters);

  // Next.js keeps hidden pages mounted; without this the sheet is still open when coming back
  useLayoutEffect(() => () => setSheetOpen(false), []);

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

      <ActiveFilterChips
        filters={filters}
        onChange={onChange}
        onToggleGenre={onToggleGenre}
        onClear={onClear}
      />

      {sheetOpen && (
        <FilterDialog
          {...controls}
          resultCount={resultCount}
          canReset={activeCount > 0}
          onClear={onClear}
          onClose={() => setSheetOpen(false)}
        />
      )}
    </div>
  );
}
