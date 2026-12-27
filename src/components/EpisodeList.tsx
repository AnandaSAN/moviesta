"use client";

import { useRef, useState } from "react";
import { SafeImage } from "@/components/SafeImage";
import { Episode, SeasonSummary } from "@/types/moviesta";

const PAGE_SIZE = 12;

interface EpisodeListProps {
  titleId: string;
  seasons: SeasonSummary[];
  firstEpisodes: Episode[] | null;
}

export function EpisodeList({ titleId, seasons, firstEpisodes }: EpisodeListProps) {
  const [activeSeason, setActiveSeason] = useState(seasons[0].seasonNumber);
  const [episodesBySeason, setEpisodesBySeason] = useState<Record<number, Episode[]>>(
    firstEpisodes ? { [seasons[0].seasonNumber]: firstEpisodes } : {}
  );
  const [failedSeason, setFailedSeason] = useState<number | null>(
    firstEpisodes ? null : seasons[0].seasonNumber
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loadingRef = useRef(new Set<number>());

  const loadSeason = async (season: number) => {
    if (episodesBySeason[season] || loadingRef.current.has(season)) return;
    loadingRef.current.add(season);
    setFailedSeason(null);
    try {
      const response = await fetch(`/api/titles/${titleId}/seasons/${season}`);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data: { episodes: Episode[] } = await response.json();
      setEpisodesBySeason((prev) => ({ ...prev, [season]: data.episodes }));
    } catch {
      setFailedSeason(season);
    } finally {
      loadingRef.current.delete(season);
    }
  };

  const selectSeason = (season: number) => {
    setActiveSeason(season);
    setVisibleCount(PAGE_SIZE);
    loadSeason(season);
  };

  const episodes = episodesBySeason[activeSeason];

  return (
    <section aria-labelledby="episode-list-heading">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="episode-list-heading" className="text-xl font-bold sm:text-2xl lg:text-[2rem]">
          Daftar Episode
        </h2>
        {seasons.length > 1 && (
          <select
            aria-label="Pilih season"
            value={activeSeason}
            onChange={(e) => selectSeason(Number(e.target.value))}
            className="max-w-full rounded-full border border-white/20 bg-panel px-4 py-2.5 text-sm transition hover:border-white/50"
          >
            {seasons.map((season) => (
              <option key={season.seasonNumber} value={season.seasonNumber}>
                {season.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {episodes ? (
        <>
          <ol className="mt-5 divide-y divide-white/15 border-y border-white/15">
            {episodes.slice(0, visibleCount).map((episode) => (
              <li key={episode.episodeNumber} className="flex gap-4 py-5 sm:gap-6">
                <SafeImage
                  path={episode.stillPath}
                  kind="still"
                  sizes="(min-width: 40rem) 11rem, 7rem"
                  alt=""
                  className="aspect-video w-28 shrink-0 self-start rounded sm:w-44"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold sm:text-lg">
                    {episode.episodeNumber}. {episode.title}
                  </h3>
                  {episode.duration && (
                    <p className="text-sm text-white/60">{episode.duration}</p>
                  )}
                  <p className="mt-1.5 line-clamp-3 max-w-3xl text-sm leading-relaxed text-white/70">
                    {episode.synopsis || "Sinopsis episode belum tersedia."}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          {episodes.length > visibleCount && (
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="mx-auto mt-6 block rounded-full bg-panel px-6 py-2.5 font-bold transition hover:bg-panel-hover"
            >
              Tampilkan lebih banyak ({episodes.length - visibleCount} lagi)
            </button>
          )}
        </>
      ) : failedSeason === activeSeason ? (
        <p className="mt-5 text-white/70">
          Daftar episode gagal dimuat.{" "}
          <button
            type="button"
            onClick={() => loadSeason(activeSeason)}
            className="font-bold text-white underline underline-offset-4"
          >
            Coba lagi
          </button>
        </p>
      ) : (
        <div role="status" className="mt-5 h-64 animate-pulse rounded-lg bg-panel">
          <span className="sr-only">Memuat episode</span>
        </div>
      )}
    </section>
  );
}
