"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Info, Play, Sparkles, Star } from "lucide-react";
import { useState } from "react";
import { SafeImage } from "@/components/SafeImage";
import { Title } from "@/types/moviesta";

interface HeroBannerProps {
  featuredTitles: Title[];
}

export function HeroBanner({ featuredTitles }: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (featuredTitles.length === 0) {
    return null;
  }

  const safeIndex = activeIndex % featuredTitles.length;
  const current = featuredTitles[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredTitles.length) % featuredTitles.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredTitles.length);
  };

  return (
    <section
      aria-label="Konten Unggulan"
      className="relative min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] w-full overflow-hidden border-b border-slate-800/80 bg-[#0b0e14]"
    >
      {/* Backdrop */}
      <div className="absolute inset-0">
        <SafeImage
          src={current.backdropUrl || current.posterUrl}
          alt={`Backdrop ${current.title}`}
          fallbackLabel={current.title}
          variant="backdrop"
          className="h-full w-full"
        />
        {/* Cinematic gradients for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0e14] via-[#0b0e14]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-[#0b0e14]/35 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] max-w-7xl flex-col justify-end px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-500/40 px-3 py-1 text-xs font-semibold text-rose-300">
              <Sparkles className="h-3.5 w-3.5" />
              Unggulan
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200 uppercase tracking-wide">
              {current.type === "series" ? "Series" : "Film"}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {current.rating.toFixed(1)}
            </span>
            <span className="text-xs text-slate-300">{current.releaseYear}</span>
            {current.duration && (
              <span className="text-xs text-slate-300">&bull; {current.duration}</span>
            )}
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {current.title}
          </h1>

          <div className="flex flex-wrap gap-2">
            {current.genres.map((genre) => (
              <Link
                key={genre}
                href={`/catalog?genre=${encodeURIComponent(genre)}`}
                className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm transition hover:bg-rose-500/30 hover:text-white"
              >
                {genre}
              </Link>
            ))}
          </div>

          <p className="line-clamp-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {current.synopsis}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/watch/${current.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 transition hover:bg-rose-400 active:scale-[0.98]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Putar Trailer</span>
            </Link>

            <Link
              href={`/title/${current.id}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 active:scale-[0.98]"
            >
              <Info className="h-4 w-4" />
              <span>Lihat Detail</span>
            </Link>
          </div>
        </div>

        {/* Carousel controls if multiple featured titles */}
        {featuredTitles.length > 1 && (
          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Pilih judul unggulan">
              {featuredTitles.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIndex}
                  aria-label={`Tampilkan ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === safeIndex ? "w-8 bg-rose-500" : "w-3 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Judul unggulan sebelumnya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-slate-200 backdrop-blur-md transition hover:border-rose-500/60 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Judul unggulan berikutnya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-slate-200 backdrop-blur-md transition hover:border-rose-500/60 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
