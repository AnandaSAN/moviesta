"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Heart, Play, Star, Users } from "lucide-react";
import { EpisodeList } from "@/components/EpisodeList";
import { MovieCard } from "@/components/MovieCard";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { Title } from "@/types/moviesta";

interface TitleDetailsProps {
  item: Title;
  recommendations: Title[];
}

export function TitleDetails({ item, recommendations }: TitleDetailsProps) {
  const { isFavorite, toggleFavorite, isHydrated } = useMoviesta();
  const favorited = isHydrated && isFavorite(item.id);

  return (
    <div className="space-y-12 pb-16">
      {/* Backdrop Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-[#0b0e14]">
        <div className="absolute inset-0">
          <SafeImage
            src={item.backdropUrl || item.posterUrl}
            alt={`Backdrop ${item.title}`}
            fallbackLabel={item.title}
            variant="backdrop"
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-[#0b0e14]/85 to-[#0b0e14]/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Link
            href="/catalog"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition hover:text-white sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Katalog</span>
          </Link>

          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            {/* Poster */}
            <div className="mx-auto w-52 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60 sm:w-64 md:mx-0">
              <div className="aspect-[2/3] w-full">
                <SafeImage
                  src={item.posterUrl}
                  alt={`Poster ${item.title}`}
                  fallbackLabel={item.title}
                  variant="poster"
                  className="h-full w-full"
                />
              </div>
            </div>

            {/* Metadata */}
            <div className="flex-1 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-rose-500/20 border border-rose-500/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-300">
                  {item.type === "series" ? "Series" : "Film"}
                </span>
                {item.featured && (
                  <span className="rounded-full bg-amber-500/20 border border-amber-500/30 px-3 py-1 text-xs font-semibold text-amber-300">
                    Konten Unggulan
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {item.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {item.rating.toFixed(1)} / 10
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  {item.releaseYear}
                </span>
                {item.duration && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-400" />
                    {item.duration}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {item.genres.map((genre) => (
                  <Link
                    key={genre}
                    href={`/catalog?genre=${encodeURIComponent(genre)}`}
                    className="rounded-lg border border-slate-700/80 bg-[#121722]/90 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-rose-500/60 hover:text-white"
                  >
                    {genre}
                  </Link>
                ))}
              </div>

              <div className="space-y-1.5">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Sinopsis
                </h2>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  {item.synopsis}
                </p>
              </div>

              {item.cast.length > 0 && (
                <div className="space-y-1.5">
                  <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-slate-400">
                    <Users className="h-4 w-4" />
                    <span>Pemeran</span>
                  </h2>
                  <p className="text-sm text-slate-300">{item.cast.join(", ")}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/watch/${item.id}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:bg-rose-400 active:scale-[0.98]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Putar Trailer / Demo</span>
                </Link>

                <button
                  type="button"
                  onClick={() => toggleFavorite(item.id)}
                  aria-pressed={favorited}
                  className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition active:scale-[0.98] ${
                    favorited
                      ? "border-rose-500/60 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                      : "border-slate-700 bg-[#121722] text-slate-200 hover:border-rose-500/50 hover:text-white"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${favorited ? "fill-current text-rose-400" : ""}`} />
                  <span>{favorited ? "Tersimpan di Favorit" : "Tambah ke Favorit"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content sections */}
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {item.type === "series" && (
          <EpisodeList titleId={item.id} seasons={item.seasons ?? []} />
        )}

        {recommendations.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Rekomendasi Serupa
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {recommendations.map((rec) => (
                <MovieCard key={rec.id} item={rec} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
