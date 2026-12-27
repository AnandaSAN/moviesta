"use client";

import Link from "next/link";
import { Star, X } from "lucide-react";
import { ContentRow } from "@/components/ContentRow";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { formatRating, typeLabel } from "@/lib/format";
import { ContentType, Title, WatchEntry } from "@/types/moviesta";

/** Shows every title in the watch history, or only those of one type. */
export function ContinueWatchingRow({ type }: { type?: ContentType }) {
  const { watchHistory, getTitleById, removeFromWatchHistory } = useMoviesta();

  // A title may still be loading, or no longer exist on TMDB
  const items = watchHistory
    .map((entry) => ({ entry, title: getTitleById(entry.id) }))
    .filter((row): row is { entry: WatchEntry; title: Title } => row.title !== undefined)
    .filter((row) => !type || row.title.type === type);

  if (items.length === 0) return null;

  return (
    <ContentRow title={`Melanjutkan Tonton ${typeLabel(type ?? "movie")}`}>
      {items.map(({ entry, title }) => (
        <div
          key={entry.id}
          className="relative aspect-[15/8] w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[calc((100%-4.5rem)/4)]"
        >
          <Link
            href={`/watch/${entry.id}`}
            draggable={false}
            className="relative block h-full overflow-hidden rounded-lg -outline-offset-2"
          >
            <SafeImage
              path={title.backdropPath}
              kind="backdrop"
              sizes="(min-width: 64rem) 22vw, 72vw"
              alt=""
              className="h-full w-full"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/90 to-transparent px-4 pb-4 pt-12">
              <span className="min-w-0 truncate font-bold">{title.title}</span>
              <span className="inline-flex shrink-0 items-center gap-1 text-sm">
                <Star className="h-3.5 w-3.5 fill-current" />
                {formatRating(title.rating)}/10
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
              <span className="block h-full bg-white" style={{ width: `${entry.progress}%` }} />
              <span className="sr-only">Sudah ditonton {entry.progress}%</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => removeFromWatchHistory(entry.id)}
            aria-label={`Hapus ${title.title} dari riwayat tontonan`}
            title="Hapus dari riwayat"
            className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 transition hover:bg-black/90"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </ContentRow>
  );
}
