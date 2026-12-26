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
    <article className="group relative aspect-[9/14] overflow-hidden rounded-lg">
      <Link
        href={`/title/${item.id}`}
        draggable={false}
        className="block h-full w-full rounded-lg -outline-offset-2"
      >
        <SafeImage
          src={item.posterUrl}
          alt=""
          fallbackLabel={item.title}
          className="h-full w-full transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-3 pb-3 pt-16">
          <span className="block text-sm font-bold leading-snug sm:text-base">{item.title}</span>
          <span className="mt-1 flex items-center justify-between gap-2 text-xs text-white/80 sm:text-sm">
            <span className="truncate">
              {item.releaseYear} &bull; {item.type === "series" ? "Series" : "Film"}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-current" />
              {item.rating.toFixed(1)}
            </span>
          </span>
        </span>
      </Link>

      <button
        type="button"
        onClick={() => toggleFavorite(item.id)}
        aria-label={`Simpan ${item.title} ke Daftar Saya`}
        aria-pressed={favorited}
        className={`absolute right-2.5 top-2.5 flex h-10 w-10 items-center justify-center rounded-full transition ${
          favorited ? "bg-primary hover:bg-primary-hover" : "bg-black/60 hover:bg-black/85"
        }`}
      >
        <Heart className={`h-4 w-4 ${favorited ? "fill-current" : ""}`} />
      </button>
    </article>
  );
}
