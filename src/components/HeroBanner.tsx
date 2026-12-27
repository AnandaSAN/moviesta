"use client";

import Link from "next/link";
import { Info, Star } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";
import { SafeImage } from "@/components/SafeImage";
import { formatRating } from "@/lib/format";
import { Title } from "@/types/moviesta";

const AUTO_ADVANCE_MS = 7000;

interface HeroBannerProps {
  featuredTitles: Title[];
  /** Page heading and controls shown over the image; the slide title then drops to h2. */
  toolbar?: ReactNode;
}

export function HeroBanner({ featuredTitles, toolbar }: HeroBannerProps) {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const count = featuredTitles.length;
  const isPaused = isHovered || isFocused;

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % count), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [count, index, isPaused]);

  if (count === 0) return null;

  const activeIndex = index % count;
  const active = featuredTitles[activeIndex];
  const SlideHeading = toolbar ? "h2" : "h1";

  return (
    <section
      aria-label="Konten Unggulan"
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className="relative flex min-h-[460px] items-end overflow-hidden sm:min-h-[520px] lg:min-h-[640px] 2xl:min-h-[760px]"
    >
      <div aria-hidden="true" className="absolute inset-0">
        {featuredTitles.map((item, idx) => (
          <SafeImage
            key={item.id}
            path={item.backdropPath}
            kind="backdrop"
            sizes="100vw"
            alt=""
            priority={idx === 0}
            className={`!absolute inset-x-0 bottom-0.5 top-0 transition-opacity duration-700 motion-reduce:transition-none ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-x-0 -bottom-1 top-0 bg-gradient-to-t from-canvas from-[2%] via-canvas/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-canvas/70 to-transparent" />
        {/* Blends the image into the solid header */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-canvas to-transparent" />
      </div>

      {toolbar && (
        <div className="absolute inset-x-0 top-0 z-20 pt-6 lg:pt-10">
          <div className="public-container">{toolbar}</div>
        </div>
      )}

      <div className={`public-container relative pt-32 ${toolbar ? "pb-8 lg:pb-12" : "pb-12 lg:pb-20"}`}>
        <div className="max-w-2xl">
          <SlideHeading className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            {active.title}
          </SlideHeading>
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed sm:text-base lg:text-lg">
            {active.synopsis}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-5 lg:mt-10">
          <div className="flex flex-wrap items-center gap-3">
            {active.trailerKey && (
              <Link
                href={`/watch/${active.id}`}
                className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold transition hover:bg-primary-hover sm:text-base"
              >
                Tonton Trailer
              </Link>
            )}
            <Link
              href={`/title/${active.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-panel px-6 py-2.5 text-sm font-bold transition hover:bg-panel-hover sm:text-base"
            >
              <Info className="h-5 w-5" />
              Selengkapnya
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/50 px-3.5 py-2 text-sm text-white/90">
              <Star className="h-4 w-4 fill-current" />
              {formatRating(active.rating)}
            </span>
            {active.certification && (
              <span className="rounded-full border border-white/50 px-3.5 py-2 text-sm text-white/90">
                {active.certification}
              </span>
            )}
          </div>

          {count > 1 && (
            <div className="flex items-center" role="group" aria-label="Pilih judul unggulan">
              {featuredTitles.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-current={idx === activeIndex}
                  aria-label={`Tampilkan ${item.title}`}
                  onClick={() => setIndex(idx)}
                  className="group px-1 py-3"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-white"
                        : "w-4 bg-white/40 group-hover:bg-white/70"
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
