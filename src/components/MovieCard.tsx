"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { Title } from "@/types/moviesta";

interface MovieCardProps {
  item: Title;
}

export function MovieCard({ item }: MovieCardProps) {
  const { isFavorite, toggleFavorite, isHydrated } = useMoviesta();
  const favorited = isHydrated && isFavorite(item.id);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-800/80 bg-[#121722] transition duration-300 hover:-translate-y-1 hover:border-rose-500/50 hover:shadow-xl hover:shadow-black/40">
      {/* Poster container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        <Link
          href={`/title/${item.id}`}
          draggable={false}
          aria-label={`Lihat detail ${item.title}`}
          className="block h-full w-full select-none"
        >
          <SafeImage
            src={item.posterUrl}
            alt={`Poster ${item.title}`}
            fallbackLabel={item.title}
            variant="poster"
            className="h-full w-full transition duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-transparent to-black/30 opacity-80" />
        </Link>

        {/* Type badge */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-100 backdrop-blur-sm border border-white/10">
          {item.type === "series" ? "Series" : "Film"}
        </span>

        {/* Touch-friendly favorite button */}
        <button
          type="button"
          onClick={() => toggleFavorite(item.id)}
          aria-label={
            favorited
              ? `Hapus ${item.title} dari favorit`
              : `Tambahkan ${item.title} ke favorit`
          }
          aria-pressed={favorited}
          className={`absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition active:scale-95 ${
            favorited
              ? "border-rose-400/60 bg-rose-500 text-white shadow-md shadow-rose-500/30"
              : "border-white/15 bg-black/60 text-slate-200 hover:border-rose-400/50 hover:bg-black/80 hover:text-rose-400"
          }`}
        >
          <Heart className={`h-4 w-4 ${favorited ? "fill-current" : ""}`} />
        </button>

        {/* Rating pill */}
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-xs font-semibold text-amber-300 backdrop-blur-sm border border-white/10">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{item.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div>
          <Link
            href={`/title/${item.id}`}
            className="line-clamp-1 text-sm font-semibold text-white transition group-hover:text-rose-400"
          >
            {item.title}
          </Link>
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
            <span>{item.releaseYear}</span>
            {item.genres[0] && (
              <>
                <span aria-hidden="true">&bull;</span>
                <span className="truncate">{item.genres[0]}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
