"use client";

import Link from "next/link";
import { Play, Tv } from "lucide-react";
import { useState } from "react";
import { Season } from "@/types/moviesta";

interface EpisodeListProps {
  titleId: string;
  seasons: Season[];
}

export function EpisodeList({ titleId, seasons }: EpisodeListProps) {
  const [activeSeason, setActiveSeason] = useState<number>(
    seasons[0]?.seasonNumber ?? 1
  );

  if (!seasons || seasons.length === 0) {
    return (
      <section className="rounded-2xl border border-slate-800/80 bg-[#121722] p-6">
        <div className="flex items-center gap-2 text-white font-semibold">
          <Tv className="h-5 w-5 text-rose-400" />
          <h2>Daftar Episode</h2>
        </div>
        <p className="mt-2 text-sm text-slate-400">
          Informasi season dan episode belum tersedia untuk series ini.
        </p>
      </section>
    );
  }

  const currentSeason =
    seasons.find((s) => s.seasonNumber === activeSeason) || seasons[0];

  return (
    <section
      aria-labelledby="episode-list-heading"
      className="space-y-5 rounded-2xl border border-slate-800/80 bg-[#121722] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <Tv className="h-5 w-5 text-rose-400" />
          <h2 id="episode-list-heading" className="text-xl font-bold text-white">
            Daftar Episode
          </h2>
        </div>

        {/* Season selector */}
        {seasons.length > 1 && (
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih Season">
            {seasons.map((season) => {
              const active = season.seasonNumber === currentSeason.seasonNumber;
              return (
                <button
                  key={season.seasonNumber}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSeason(season.seasonNumber)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-rose-500 text-white shadow-md shadow-rose-500/20"
                      : "bg-[#19202e] text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  Season {season.seasonNumber}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {currentSeason.title && (
        <p className="text-sm font-medium text-slate-300">{currentSeason.title}</p>
      )}

      <div className="divide-y divide-slate-800/80">
        {currentSeason.episodes.map((ep) => (
          <div
            key={ep.id}
            className="flex flex-col gap-3 py-4 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-rose-500/15 px-1.5 text-xs font-bold text-rose-300">
                  E{ep.episodeNumber}
                </span>
                <h3 className="text-sm font-semibold text-white sm:text-base">
                  {ep.title}
                </h3>
                <span className="text-xs text-slate-400">&bull; {ep.duration}</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                {ep.synopsis}
              </p>
            </div>

            <Link
              href={`/watch/${titleId}?season=${currentSeason.seasonNumber}&episode=${ep.episodeNumber}`}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#19202e] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-rose-500 hover:bg-rose-500"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Tonton Demo</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
