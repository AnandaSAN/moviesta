"use client";

import { Film } from "lucide-react";
import { useMemo } from "react";
import { ContinueWatchingRow } from "@/components/ContinueWatchingRow";
import { EmptyState } from "@/components/EmptyState";
import { HeroBanner } from "@/components/HeroBanner";
import { PosterRow } from "@/components/PosterRow";
import { useMoviesta } from "@/context/MoviestaContext";
import { buildRows, topTenIds } from "@/lib/rows";

export default function HomePage() {
  const { titles, isLoadingTitles } = useMoviesta();

  const { rows, trendingMovies, topTen } = useMemo(
    () => ({
      rows: buildRows(titles),
      trendingMovies: buildRows(titles.filter((item) => item.type === "movie")).trending,
      topTen: topTenIds(titles),
    }),
    [titles]
  );

  return (
    <div className="pb-20">
      <HeroBanner featuredTitles={rows.featured} />
      {titles.length === 0 && !isLoadingTitles && (
        <EmptyState
          icon={Film}
          headingLevel="h1"
          title="Katalog masih kosong"
          description="Belum ada film atau series yang dipilih untuk ditampilkan."
        />
      )}
      <div className="mt-6 space-y-12 lg:mt-10 lg:space-y-20">
        <ContinueWatchingRow />
        <PosterRow title="Top Rating Film dan Series Hari Ini" items={rows.topRated} topTenIds={topTen} />
        <PosterRow title="Film Trending" items={trendingMovies} topTenIds={topTen} />
        <PosterRow title="Rilis Baru" items={rows.newest} topTenIds={topTen} />
      </div>
    </div>
  );
}
