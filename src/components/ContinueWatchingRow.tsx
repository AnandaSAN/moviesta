"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { ContentRow } from "@/components/ContentRow";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { Title, WatchEntry } from "@/types/moviesta";

function watchHref(entry: WatchEntry): string {
  return entry.season && entry.episode
    ? `/watch/${entry.id}?season=${entry.season}&episode=${entry.episode}`
    : `/watch/${entry.id}`;
}

export function ContinueWatchingRow() {
  const { watchHistory, getTitleById } = useMoviesta();

  // Titles removed from the catalog may still be in the history
  const items = watchHistory
    .map((entry) => ({ entry, title: getTitleById(entry.id) }))
    .filter((row): row is { entry: WatchEntry; title: Title } => row.title !== undefined);

  if (items.length === 0) return null;

  return (
    <ContentRow title="Melanjutkan Tonton Film">
      {items.map(({ entry, title }) => (
        <Link
          key={entry.id}
          href={watchHref(entry)}
          draggable={false}
          className="relative aspect-[15/8] w-[72%] shrink-0 snap-start overflow-hidden rounded-lg -outline-offset-2 sm:w-[44%] md:w-[31%] lg:w-[calc((100%-4.5rem)/4)]"
        >
          <SafeImage
            src={title.backdropUrl || title.posterUrl}
            alt=""
            fallbackLabel={title.title}
            variant="backdrop"
            className="h-full w-full"
          />
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/90 to-transparent px-4 pb-4 pt-12">
            <span className="min-w-0">
              <span className="block truncate font-bold">{title.title}</span>
              {entry.season && entry.episode && (
                <span className="block text-xs text-white/80">
                  Season {entry.season}, Episode {entry.episode}
                </span>
              )}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-sm">
              <Star className="h-3.5 w-3.5 fill-current" />
              {title.rating.toFixed(1)}/10
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
            <span className="block h-full bg-white" style={{ width: `${entry.progress}%` }} />
            <span className="sr-only">Sudah ditonton {entry.progress}%</span>
          </span>
        </Link>
      ))}
    </ContentRow>
  );
}
