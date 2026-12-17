"use client";

import { useMemo } from "react";
import { ContentRow } from "@/components/ContentRow";
import { GenreList } from "@/components/GenreList";
import { HeroBanner } from "@/components/HeroBanner";
import { ALL_GENRES } from "@/data/titles";
import { useMoviesta } from "@/context/MoviestaContext";

export default function HomePage() {
  const { titles, isHydrated } = useMoviesta();

  const featuredTitles = useMemo(() => {
    const featured = titles.filter((t) => t.featured);
    if (featured.length > 0) return featured;
    return [...titles].sort((a, b) => b.popularity - a.popularity).slice(0, 3);
  }, [titles]);

  const popularToday = useMemo(
    () => [...titles].sort((a, b) => b.popularity - a.popularity).slice(0, 8),
    [titles]
  );

  const newlyAdded = useMemo(
    () =>
      [...titles]
        .sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          if (dateB !== dateA) return dateB - dateA;
          return b.releaseYear - a.releaseYear;
        })
        .slice(0, 8),
    [titles]
  );

  const featuredSeries = useMemo(
    () =>
      titles
        .filter((t) => t.type === "series")
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8),
    [titles]
  );

  const genreCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const genre of ALL_GENRES) {
      counts[genre] = 0;
    }
    for (const item of titles) {
      for (const g of item.genres) {
        counts[g] = (counts[g] || 0) + 1;
      }
    }
    return counts;
  }, [titles]);

  const availableGenres = useMemo(() => {
    const set = new Set<string>(ALL_GENRES);
    titles.forEach((t) => t.genres.forEach((g) => set.add(g)));
    return Array.from(set);
  }, [titles]);

  return (
    <div className="space-y-12 pb-16">
      {!isHydrated ? (
        <div className="h-[520px] w-full animate-pulse bg-[#121722]" />
      ) : (
        <HeroBanner featuredTitles={featuredTitles} />
      )}

      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <ContentRow
          title="Populer Hari Ini"
          subtitle="Judul yang paling banyak ditonton dan diminati minggu ini."
          items={popularToday}
          seeAllHref="/catalog?sort=popular"
        />

        <ContentRow
          title="Baru Ditambahkan"
          subtitle="Rilisan terbaru yang baru saja masuk ke katalog Moviesta."
          items={newlyAdded}
          seeAllHref="/catalog?sort=newest"
        />

        <ContentRow
          title="Series Pilihan"
          subtitle="Serial terbaik dengan alur cerita mendalam dan rating tinggi."
          items={featuredSeries}
          seeAllHref="/catalog?type=series"
        />

        <GenreList genres={availableGenres} titleCounts={genreCounts} />
      </div>
    </div>
  );
}
