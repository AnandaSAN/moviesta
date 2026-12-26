"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { useState } from "react";
import { Season } from "@/types/moviesta";

interface EpisodeListProps {
  titleId: string;
  seasons: Season[];
}

export function EpisodeList({ titleId, seasons }: EpisodeListProps) {
  const [activeSeason, setActiveSeason] = useState(seasons[0]?.seasonNumber ?? 1);
  const currentSeason = seasons.find((s) => s.seasonNumber === activeSeason) ?? seasons[0];

  return (
    <section aria-labelledby="episode-list-heading">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="episode-list-heading" className="text-xl font-bold sm:text-2xl lg:text-[2rem]">
          Daftar Episode
        </h2>
        {seasons.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih season">
            {seasons.map((season) => {
              const active = season.seasonNumber === currentSeason.seasonNumber;
              return (
                <button
                  key={season.seasonNumber}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveSeason(season.seasonNumber)}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                    active
                      ? "bg-primary hover:bg-primary-hover"
                      : "bg-panel text-white/80 hover:bg-[#40464a] hover:text-white"
                  }`}
                >
                  Season {season.seasonNumber}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {!currentSeason ? (
        <p className="mt-4 text-white/70">
          Informasi season dan episode belum tersedia untuk series ini.
        </p>
      ) : (
        <>
          {currentSeason.title && <p className="mt-2 text-white/70">{currentSeason.title}</p>}
          <ol className="mt-5 divide-y divide-white/15 border-y border-white/15">
            {currentSeason.episodes.map((ep) => (
              <li key={ep.id}>
                <Link
                  href={`/watch/${titleId}?season=${currentSeason.seasonNumber}&episode=${ep.episodeNumber}`}
                  className="group flex items-center gap-4 py-5 transition hover:bg-white/5 sm:gap-6 sm:px-4"
                >
                  <span className="w-6 shrink-0 text-center text-xl font-bold text-white/60 sm:text-2xl">
                    {ep.episodeNumber}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-bold sm:text-lg">{ep.title}</span>
                      <span className="text-sm text-white/60">{ep.duration}</span>
                    </span>
                    <span className="mt-1 block max-w-3xl text-sm leading-relaxed text-white/70">
                      {ep.synopsis}
                    </span>
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 transition group-hover:bg-white group-hover:text-canvas">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
