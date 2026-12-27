"use client";

import { Film } from "lucide-react";
import { useMemo } from "react";
import { ContinueWatchingRow } from "@/components/ContinueWatchingRow";
import { EmptyState } from "@/components/EmptyState";
import { HeroBanner } from "@/components/HeroBanner";
import { PosterRow } from "@/components/PosterRow";
import { useMoviesta } from "@/context/MoviestaContext";

const ROW_SIZE = 10;

export default function HomePage() {
  const { titles, isLoadingTitles } = useMoviesta();

  const { featured, topRated, trendingMovies, newest, topTenIds } = useMemo(() => {
    const byPopularity = [...titles].sort((a, b) => b.popularity - a.popularity);
    const marked = titles.filter((t) => t.featured);

    return {
      featured: marked.length > 0 ? marked : byPopularity.slice(0, 3),
      topRated: [...titles].sort((a, b) => b.rating - a.rating).slice(0, ROW_SIZE),
      trendingMovies: byPopularity.filter((t) => t.type === "movie").slice(0, ROW_SIZE),
      newest: [...titles]
        .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
        .slice(0, ROW_SIZE),
      topTenIds: new Set(byPopularity.slice(0, 10).map((t) => t.id)),
    };
  }, [titles]);

  return (
    <div className="pb-20">
      <HeroBanner featuredTitles={featured} />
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
        <PosterRow title="Top Rating Film dan Series Hari Ini" items={topRated} topTenIds={topTenIds} />
        <PosterRow title="Film Trending" items={trendingMovies} topTenIds={topTenIds} />
        <PosterRow title="Rilis Baru" items={newest} topTenIds={topTenIds} />
      </div>
    </div>
  );
}
