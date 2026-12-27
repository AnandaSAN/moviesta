"use client";

import { Film } from "lucide-react";
import { useMemo } from "react";
import { ContinueWatchingRow } from "@/components/ContinueWatchingRow";
import { EmptyState } from "@/components/EmptyState";
import { HeroBanner } from "@/components/HeroBanner";
import { PosterRow } from "@/components/PosterRow";
import { useMoviesta } from "@/context/MoviestaContext";
import { buildHomeRows, heroTitles } from "@/lib/rows";

export default function HomePage() {
  const { titles, isLoadingTitles } = useMoviesta();

  const { hero, rows } = useMemo(
    () => ({ hero: heroTitles(titles), rows: buildHomeRows(titles) }),
    [titles]
  );

  return (
    <div className="pb-20">
      <HeroBanner featuredTitles={hero} />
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
        <PosterRow title="Film dan Series Rating Tinggi" items={rows.topRated} />
        <PosterRow title="Film Populer" items={rows.popularMovies} />
        <PosterRow title="Rilis Terbaru" items={rows.newest} />
      </div>
    </div>
  );
}
