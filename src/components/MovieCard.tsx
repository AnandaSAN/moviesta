"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { formatRating, releaseYear, typeLabel } from "@/lib/format";
import { Title } from "@/types/moviesta";

interface MovieCardProps {
  item: Title;
}

export function MovieCard({ item }: MovieCardProps) {
  const { isFavorite, toggleFavorite, isHydrated } = useMoviesta();
  const favorited = isHydrated && isFavorite(item.id);

  return (
    <article className="group relative">
      <Link href={`/title/${item.id}`} draggable={false} className="block rounded-lg">
        <SafeImage
          path={item.posterPath}
          kind="poster"
          sizes="(min-width: 64rem) 17vw, 45vw"
          alt=""
          className="aspect-[2/3] w-full rounded-lg transition group-hover:brightness-110"
        />
        <span className="mt-3 line-clamp-2 font-bold leading-snug">{item.title}</span>
        <span className="mt-1 flex items-center justify-between gap-2 text-sm text-white/70">
          <span className="truncate">
            {[releaseYear(item), typeLabel(item.type)].filter(Boolean).join(" • ")}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-current" />
            {formatRating(item.rating)}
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
