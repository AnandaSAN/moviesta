"use client";

import Link from "next/link";
import { Check, ChevronDown, Play, Plus, Star } from "lucide-react";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { ContentRow } from "@/components/ContentRow";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { formatRating } from "@/lib/format";
import { Title } from "@/types/moviesta";

const OPEN_DELAY_MS = 400;
const CLOSE_DELAY_MS = 150;

interface PosterRowProps {
  title: string;
  items: Title[];
  topTenIds: Set<string>;
}

interface PreviewState {
  item: Title;
  left: number;
  width: number;
}

export function PosterRow({ title, items, topTenIds }: PosterRowProps) {
  const { isFavorite, toggleFavorite } = useMoviesta();
  const [preview, setPreview] = useState<PreviewState | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const closePreview = () => {
    window.clearTimeout(timerRef.current);
    setPreview(null);
  };

  const scheduleClose = () => {
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setPreview(null), CLOSE_DELAY_MS);
  };

  const scheduleOpen = (e: PointerEvent<HTMLElement>, item: Title) => {
    // Touch users go straight to the detail page
    if (e.pointerType !== "mouse" || e.buttons !== 0) return;
    const card = e.currentTarget;
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      const row = card.closest<HTMLElement>("[data-row]");
      if (!row) return;
      const cardRect = card.getBoundingClientRect();
      const rowRect = row.getBoundingClientRect();
      const width = Math.min(400, Math.max(300, cardRect.width * 1.6));
      const centered = cardRect.left - rowRect.left + (cardRect.width - width) / 2;
      const left = Math.max(0, Math.min(centered, rowRect.width - width));
      setPreview({ item, left, width });
    }, OPEN_DELAY_MS);
  };

  if (items.length === 0) return null;

  const saved = preview ? isFavorite(preview.item.id) : false;

  return (
    <ContentRow
      title={title}
      onScroll={closePreview}
      overlay={
        preview && (
          <div
            onPointerEnter={() => window.clearTimeout(timerRef.current)}
            onPointerLeave={scheduleClose}
            style={{ left: preview.left, width: preview.width }}
            className="absolute top-1/2 z-30 -translate-y-1/2 overflow-hidden rounded-xl bg-canvas shadow-2xl shadow-black/80 ring-1 ring-white/10"
          >
            <Link href={`/title/${preview.item.id}`} className="block">
              <SafeImage
                path={preview.item.backdropPath}
                kind="backdrop"
                sizes="25rem"
                alt=""
                className="aspect-[16/10] w-full"
              />
            </Link>
            <div className="space-y-4 p-5">
              <div className="flex items-center gap-3">
                {preview.item.trailerKey && (
                  <Link
                    href={`/watch/${preview.item.id}`}
                    aria-label={`Putar trailer ${preview.item.title}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-canvas transition hover:bg-white/80"
                  >
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => toggleFavorite(preview.item.id)}
                  aria-pressed={saved}
                  aria-label={`Simpan ${preview.item.title} ke Daftar Saya`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 transition hover:bg-white/10"
                >
                  {saved ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </button>
                <Link
                  href={`/title/${preview.item.id}`}
                  aria-label={`Lihat detail ${preview.item.title}`}
                  className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/60 transition hover:bg-white/10"
                >
                  <ChevronDown className="h-5 w-5" />
                </Link>
              </div>
              <p className="text-lg font-bold leading-snug">{preview.item.title}</p>
              <div className="flex items-center gap-3 text-sm">
                {preview.item.certification && (
                  <span className="rounded-full bg-panel px-2.5 py-1 font-bold">
                    {preview.item.certification}
                  </span>
                )}
                <span className="font-bold">{preview.item.duration}</span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {formatRating(preview.item.rating)}
                </span>
              </div>
              <p className="text-sm text-white/70">
                {preview.item.genres.slice(0, 3).join("  •  ")}
              </p>
            </div>
          </div>
        )
      }
    >
      {items.map((item) => (
        <Link
          key={item.id}
          href={`/title/${item.id}`}
          draggable={false}
          onPointerEnter={(e) => scheduleOpen(e, item)}
          onPointerLeave={scheduleClose}
          onPointerDown={closePreview}
          className="relative aspect-[2/3] w-[42%] shrink-0 snap-start overflow-hidden rounded-lg -outline-offset-2 sm:w-[30%] md:w-[23%] lg:w-[calc((100%-6rem)/5)]"
        >
          <SafeImage
            path={item.posterPath}
            kind="poster"
            sizes="(min-width: 64rem) 17vw, 42vw"
            alt={item.title}
            fallbackLabel={item.title}
            className="h-full w-full"
          />
          {item.hasNewEpisode && (
            <span className="absolute left-2.5 top-2.5 rounded-full bg-primary px-3 py-1 text-xs font-bold">
              Episode Baru
            </span>
          )}
          {topTenIds.has(item.id) && (
            <span className="absolute right-2.5 top-0 w-9 rounded-b bg-badge py-1.5 text-center text-xs leading-tight">
              Top
              <br />
              10
            </span>
          )}
        </Link>
      ))}
    </ContentRow>
  );
}
