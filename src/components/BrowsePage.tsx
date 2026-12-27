"use client";

import { Film, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useLayoutEffect, useMemo, useState } from "react";
import { ContinueWatchingRow } from "@/components/ContinueWatchingRow";
import { EmptyState } from "@/components/EmptyState";
import { FilterDialog } from "@/components/FilterDialog";
import { ActiveFilterChips, SORT_LABELS } from "@/components/filterOptions";
import { HeroBanner } from "@/components/HeroBanner";
import { MovieCard } from "@/components/MovieCard";
import { PosterRow } from "@/components/PosterRow";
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
import { typeLabel } from "@/lib/format";
import { buildRows, topTenIds } from "@/lib/rows";
import { CatalogTitle, ContentType } from "@/types/moviesta";

interface BrowseRowsProps {
  type: ContentType;
  rows: ReturnType<typeof buildRows>;
  topTen: Set<string>;
}

function BrowseRows({ type, rows, topTen }: BrowseRowsProps) {
  const label = typeLabel(type);
  return (
    // The first heading leaves room for the filter button beside it
    <div className="space-y-12 lg:space-y-20 [&>section:first-child_h2]:pr-14 md:[&>section:first-child_h2]:pr-28">
      <ContinueWatchingRow type={type} />
      <PosterRow title={`${label} Pilihan Moviesta`} items={rows.curated} topTenIds={topTen} />
      <PosterRow title={`Top Rating ${label} Hari Ini`} items={rows.topRated} topTenIds={topTen} />
      <PosterRow title={`${label} Trending`} items={rows.trending} topTenIds={topTen} />
      <PosterRow title="Rilis Baru" items={rows.newest} topTenIds={topTen} />
    </div>
  );
}

/** The poster rows, or a grid of matching titles once a filter or order is chosen. */
function BrowseContent({ titles, ...rowsProps }: BrowseRowsProps & { titles: CatalogTitle[] }) {
  const { type } = rowsProps;
  const searchParams = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);

  // Next.js keeps hidden pages mounted; without this the pop-up is still open when coming back
  useLayoutEffect(() => () => setFilterOpen(false), []);

  const filters = useMemo(() => ({ ...parseFilters(searchParams), type }), [searchParams, type]);
  const sortBy = parseSort(searchParams, "");
  const results = useMemo(
    () =>
      sortTitles(
        titles.filter((item) => matchesFilters(item, filters)),
        sortBy
      ),
    [titles, filters, sortBy]
  );

  const isSorted = sortBy !== defaultSort("");
  const activeCount = countActiveFilters(filters);
  const isFiltering = activeCount > 0 || isSorted;
  const resetSort = () => replaceParams({ sort: null });
  const clearAll = () => {
    clearFilters();
    resetSort();
  };

  return (
    <div className="relative">
      {/* Shares the line of the first row's heading; the heights match its line height */}
      <div className="public-container pointer-events-none absolute inset-x-0 top-0 z-10 flex h-7 items-center justify-between gap-4 sm:h-8 lg:h-[2.667rem]">
        <p role="status" className="text-xl font-bold sm:text-2xl lg:text-[2rem]">
          {isFiltering && `${results.length} judul`}
        </p>
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          aria-haspopup="dialog"
          className={`pointer-events-auto relative inline-flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full border bg-panel text-sm transition md:w-auto md:px-3.5 ${
            activeCount > 0 ? "border-white" : "border-white/20 hover:border-white/50"
          }`}
        >
          <SlidersHorizontal className="h-4 w-4 md:h-3.5 md:w-3.5" />
          <span className="sr-only md:not-sr-only">Filter</span>
          {activeCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 min-w-5 rounded-full md:static bg-white px-1.5 text-center text-xs font-bold leading-5 text-canvas">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      {isFiltering ? (
        <div className="public-container space-y-6 pt-12 lg:pt-18">
          <ActiveFilterChips
            filters={filters}
            onChange={changeFilters}
            onToggleGenre={toggleGenre}
            sort={isSorted ? { label: SORT_LABELS[sortBy], onRemove: resetSort } : undefined}
            onClear={clearAll}
          />
          {results.length > 0 ? (
            <div className="poster-grid">
              {results.map((item) => (
                <MovieCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Film}
              title="Tidak ada judul yang cocok"
              description="Coba kurangi filter yang sedang aktif."
            />
          )}
        </div>
      ) : (
        <BrowseRows {...rowsProps} />
      )}

      {filterOpen && (
        <FilterDialog
          titles={titles}
          filters={filters}
          onChange={changeFilters}
          onToggleGenre={toggleGenre}
          sortBy={sortBy}
          onSortChange={(sort) =>
            replaceParams({ sort: sort === defaultSort("") ? null : sort })
          }
          resultCount={results.length}
          canReset={isFiltering}
          onClear={clearAll}
          onClose={() => setFilterOpen(false)}
        />
      )}
    </div>
  );
}

/** Landing page for one content type. */
export function BrowsePage({ type }: { type: ContentType }) {
  const { titles, isLoadingTitles } = useMoviesta();
  const label = typeLabel(type);

  const { ofType, rows, topTen } = useMemo(() => {
    const ofType = titles.filter((item) => item.type === type);
    return {
      ofType,
      rows: buildRows(ofType),
      topTen: topTenIds(titles),
    };
  }, [titles, type]);

  if (rows.featured.length === 0) {
    return (
      <EmptyState
        icon={Film}
        headingLevel="h1"
        title={isLoadingTitles ? `Memuat ${label.toLowerCase()}...` : `Belum ada ${label.toLowerCase()}`}
        description={
          isLoadingTitles
            ? "Tunggu sebentar."
            : `Belum ada ${label.toLowerCase()} yang dipilih untuk ditampilkan.`
        }
      />
    );
  }

  return (
    <div className="pb-20">
      <HeroBanner
        featuredTitles={rows.featured}
        toolbar={<h1 className="text-2xl font-bold lg:text-3xl">{label}</h1>}
      />
      {/* The rows are the fallback, so they are in the HTML before the URL filters are known */}
      <div className="mt-2 lg:mt-4">
        <Suspense
          fallback={
            <BrowseRows type={type} rows={rows} topTen={topTen} />
          }
        >
          <BrowseContent type={type} titles={ofType} rows={rows} topTen={topTen} />
        </Suspense>
      </div>
    </div>
  );
}
