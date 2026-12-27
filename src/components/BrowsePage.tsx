"use client";

import Link from "next/link";
import { Film, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useLayoutEffect, useMemo, useState } from "react";
import { ContinueWatchingRow } from "@/components/ContinueWatchingRow";
import { EmptyState } from "@/components/EmptyState";
import { FilterDialog } from "@/components/FilterDialog";
import { FilterMenu } from "@/components/FilterMenu";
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
    <div className="space-y-12 lg:space-y-20">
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
    <>
      <div className="public-container mt-2 flex items-center justify-between gap-4 lg:mt-4">
        <p role="status" className="text-sm text-white/70">
          {isFiltering && `${results.length} judul`}
        </p>
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          aria-haspopup="dialog"
          className={`inline-flex h-9 items-center gap-2 rounded-full border bg-panel px-3.5 text-sm transition ${
            activeCount > 0 ? "border-white" : "border-white/20 hover:border-white/50"
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filter
          {activeCount > 0 && (
            <span className="min-w-5 rounded-full bg-white px-1.5 text-center text-xs font-bold leading-5 text-canvas">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      <div className="mt-4 lg:mt-6">
        {isFiltering ? (
          <div className="public-container space-y-6">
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
      </div>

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
    </>
  );
}

/** Landing page for one content type. */
export function BrowsePage({ type }: { type: ContentType }) {
  const { titles, isLoadingTitles } = useMoviesta();
  const label = typeLabel(type);

  const { ofType, rows, genres, topTen } = useMemo(() => {
    const ofType = titles.filter((item) => item.type === type);
    return {
      ofType,
      rows: buildRows(ofType),
      genres: [...new Set(ofType.flatMap((item) => item.genres))].sort((a, b) =>
        a.localeCompare(b)
      ),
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
        toolbar={
          <div className="flex items-center gap-3 lg:gap-4">
            <h1 className="text-2xl font-bold lg:mr-2 lg:text-3xl">{label}</h1>
            {/* On small screens the genres are in the filter pop-up */}
            <div className="hidden md:block">
              <FilterMenu label="Genre" panelClassName="w-60 sm:w-96">
                {/* The scroller is separate: a height limit on the columns would add a third one */}
                <div className="max-h-80 overflow-y-auto p-2">
                  <ul className="columns-2 gap-1">
                    {genres.map((genre) => (
                      <li key={genre} className="break-inside-avoid">
                        <Link
                          href={`/catalog?type=${type}&genre=${encodeURIComponent(genre)}`}
                          className="block rounded-lg px-3 py-2.5 text-sm -outline-offset-2 transition hover:bg-panel"
                        >
                          {genre}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </FilterMenu>
            </div>
          </div>
        }
      />
      {/* The rows are the fallback, so they are in the HTML before the URL filters are known */}
      <Suspense
        fallback={
          <div className="mt-15 lg:mt-19">
            <BrowseRows type={type} rows={rows} topTen={topTen} />
          </div>
        }
      >
        <BrowseContent type={type} titles={ofType} rows={rows} topTen={topTen} />
      </Suspense>
    </div>
  );
}
