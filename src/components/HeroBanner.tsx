"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Info, Play, Sparkles, Star } from "lucide-react";
import { TransitionEvent, useEffect, useMemo, useRef, useState } from "react";
import { SafeImage } from "@/components/SafeImage";
import { Title } from "@/types/moviesta";

interface HeroBannerProps {
  featuredTitles: Title[];
}

export function HeroBanner({ featuredTitles }: HeroBannerProps) {
  const count = featuredTitles.length;
  // Track index uses cloned edges when count > 1: [last, ...items, first]
  const [trackIndex, setTrackIndex] = useState(count > 1 ? 1 : 0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const isTransitioningRef = useRef(false);

  const slides = useMemo(() => {
    if (count <= 1) return featuredTitles;
    return [featuredTitles[count - 1], ...featuredTitles, featuredTitles[0]];
  }, [featuredTitles, count]);

  const safeTrackIndex = useMemo(() => {
    if (count <= 1) return 0;
    if (trackIndex < 0) return 0;
    if (trackIndex > count + 1) return count + 1;
    return trackIndex;
  }, [count, trackIndex]);

  const activeDotIndex = useMemo(() => {
    if (count <= 1) return 0;
    if (safeTrackIndex === 0) return count - 1;
    if (safeTrackIndex === count + 1) return 0;
    return safeTrackIndex - 1;
  }, [count, safeTrackIndex]);

  // Re-enable CSS transition on the frame after a silent snap
  useEffect(() => {
    if (isTransitionEnabled) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsTransitionEnabled(true);
        isTransitioningRef.current = false;
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [isTransitionEnabled]);

  // Safety fallback to unlock transition state if transitionend doesn't fire
  useEffect(() => {
    if (!isTransitioningRef.current) return;
    const fallback = window.setTimeout(() => {
      isTransitioningRef.current = false;
    }, 600);
    return () => window.clearTimeout(fallback);
  }, [safeTrackIndex]);

  // Auto-advance every 3 seconds
  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      setIsTransitionEnabled(true);
      setTrackIndex((prev) => (prev >= count + 1 ? 1 : prev + 1));
    }, 3000);

    return () => window.clearInterval(timer);
  }, [count, isPaused]);

  if (count === 0) {
    return null;
  }

  const handlePrev = () => {
    if (count <= 1 || isTransitioningRef.current) return;
    if (safeTrackIndex <= 0) return;
    isTransitioningRef.current = true;
    setIsTransitionEnabled(true);
    setTrackIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (count <= 1 || isTransitioningRef.current) return;
    if (safeTrackIndex >= count + 1) return;
    isTransitioningRef.current = true;
    setIsTransitionEnabled(true);
    setTrackIndex((prev) => prev + 1);
  };

  const handleDotClick = (idx: number) => {
    if (count <= 1 || isTransitioningRef.current) return;
    const target = idx + 1;
    if (target === safeTrackIndex) return;
    isTransitioningRef.current = true;
    setIsTransitionEnabled(true);
    setTrackIndex(target);
  };

  const handleTransitionEnd = (e: TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (count <= 1) {
      isTransitioningRef.current = false;
      return;
    }

    if (safeTrackIndex === count + 1) {
      setIsTransitionEnabled(false);
      setTrackIndex(1);
    } else if (safeTrackIndex === 0) {
      setIsTransitionEnabled(false);
      setTrackIndex(count);
    } else {
      isTransitioningRef.current = false;
    }
  };

  return (
    <section
      aria-label="Konten Unggulan"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] w-full overflow-hidden border-b border-slate-800/80 bg-[#0b0e14]"
    >
      {/* Sliding Track */}
      <div
        onTransitionEnd={handleTransitionEnd}
        className={`flex ${
          isTransitionEnabled ? "transition-transform duration-500 ease-out" : ""
        }`}
        style={{ transform: `translateX(-${safeTrackIndex * 100}%)` }}
      >
        {slides.map((item, slideIdx) => (
          <div
            key={`${item.id}-${slideIdx}`}
            className="relative min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] w-full shrink-0"
          >
            {/* Backdrop */}
            <div className="absolute inset-0">
              <SafeImage
                src={item.backdropUrl || item.posterUrl}
                alt={`Backdrop ${item.title}`}
                fallbackLabel={item.title}
                variant="backdrop"
                className="h-full w-full"
              />
              {/* Cinematic gradients for text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b0e14] via-[#0b0e14]/80 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-[#0b0e14]/35 to-black/30" />
            </div>

            {/* Slide Content */}
            <div className="relative mx-auto flex min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] max-w-7xl flex-col justify-end px-4 pb-20 pt-24 sm:px-6 lg:px-8">
              <div className="max-w-2xl space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-500/40 px-3 py-1 text-xs font-semibold text-rose-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Unggulan
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200 uppercase tracking-wide">
                    {item.type === "series" ? "Series" : "Film"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {item.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-slate-300">{item.releaseYear}</span>
                  {item.duration && (
                    <span className="text-xs text-slate-300">&bull; {item.duration}</span>
                  )}
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {item.title}
                </h1>

                <div className="flex flex-wrap gap-2">
                  {item.genres.map((genre) => (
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
                  {item.synopsis}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/watch/${item.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 transition hover:bg-rose-400 active:scale-[0.98]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Putar Trailer</span>
                  </Link>

                  <Link
                    href={`/title/${item.id}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 active:scale-[0.98]"
                  >
                    <Info className="h-4 w-4" />
                    <span>Lihat Detail</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Overlay Carousel Controls */}
      {count > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div
            className="pointer-events-auto flex items-center gap-2"
            role="tablist"
            aria-label="Pilih judul unggulan"
          >
            {featuredTitles.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeDotIndex}
                aria-label={`Tampilkan ${item.title}`}
                onClick={() => handleDotClick(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeDotIndex ? "w-8 bg-rose-500" : "w-3 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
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
    </section>
  );
}
