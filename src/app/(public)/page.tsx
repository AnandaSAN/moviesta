"use client";

import { useMemo } from "react";
import { ContinueWatchingRow } from "@/components/ContinueWatchingRow";
import { HeroBanner } from "@/components/HeroBanner";
import { PosterRow } from "@/components/PosterRow";
import { useMoviesta } from "@/context/MoviestaContext";
import { Title } from "@/types/moviesta";

const ROW_SIZE = 10;
const NEW_BADGE_COUNT = 3;

const addedAt = (item: Title) => (item.createdAt ? Date.parse(item.createdAt) : 0);

export default function HomePage() {
  const { titles } = useMoviesta();

  const { featured, topRated, trendingMovies, newest, topTenIds, newIds } = useMemo(() => {
    const byPopularity = [...titles].sort((a, b) => b.popularity - a.popularity);
    const byNewest = [...titles].sort(
      (a, b) => addedAt(b) - addedAt(a) || b.releaseYear - a.releaseYear
    );
    const marked = titles.filter((t) => t.featured);

    return {
      featured: marked.length > 0 ? marked : byPopularity.slice(0, 3),
      topRated: [...titles].sort((a, b) => b.rating - a.rating).slice(0, ROW_SIZE),
      trendingMovies: byPopularity.filter((t) => t.type === "movie").slice(0, ROW_SIZE),
      newest: byNewest.slice(0, ROW_SIZE),
      topTenIds: new Set(byPopularity.slice(0, 10).map((t) => t.id)),
      newIds: new Set(byNewest.slice(0, NEW_BADGE_COUNT).map((t) => t.id)),
    };
  }, [titles]);

  const badges = { topTenIds, newIds };

  return (
    <div className="pb-20">
      <HeroBanner featuredTitles={featured} />
      <div className="mt-6 space-y-12 lg:mt-10 lg:space-y-20">
        <ContinueWatchingRow />
        <PosterRow title="Top Rating Film dan Series Hari Ini" items={topRated} {...badges} />
        <PosterRow title="Film Trending" items={trendingMovies} {...badges} />
        <PosterRow title="Rilis Baru" items={newest} {...badges} />
      </div>
    </div>
  );
}
