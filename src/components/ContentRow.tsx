"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { MouseEvent, useRef, useState } from "react";
import { MovieCard } from "@/components/MovieCard";
import { Title } from "@/types/moviesta";

interface ContentRowProps {
  title: string;
  subtitle?: string;
  items: Title[];
  seeAllHref?: string;
}

export function ContentRow({ title, subtitle, items, seeAllHref }: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const didDragRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const scrollByAmount = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const offset = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -offset : offset,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current || e.button !== 0) return;
    isDownRef.current = true;
    didDragRef.current = false;
    startXRef.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftRef.current = scrollRef.current.scrollLeft;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current || !scrollRef.current) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 6) {
      if (!didDragRef.current) {
        didDragRef.current = true;
        setIsDragging(true);
      }
      e.preventDefault();
      scrollRef.current.scrollLeft = scrollLeftRef.current - walk;
    }
  };

  const stopDragging = () => {
    isDownRef.current = false;
    if (isDragging) {
      setIsDragging(false);
    }
  };

  const handleClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      e.preventDefault();
      e.stopPropagation();
      didDragRef.current = false;
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByAmount("left")}
                aria-label={`Geser ${title} ke kiri`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 bg-[#121722] text-slate-300 transition hover:border-rose-500/60 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount("right")}
                aria-label={`Geser ${title} ke kanan`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 bg-[#121722] text-slate-300 transition hover:border-rose-500/60 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
          {seeAllHref && (
            <Link
              href={seeAllHref}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-400 transition hover:text-rose-300 sm:text-sm"
            >
              <span>Lihat Semua</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-[#121722]/60 p-8 text-center text-sm text-slate-400">
          Belum ada judul pada kategori ini.
        </div>
      ) : (
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onClickCapture={handleClickCapture}
          onDragStart={(e) => e.preventDefault()}
          className={`no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 select-none ${
            isDragging
              ? "cursor-grabbing snap-none"
              : "cursor-grab snap-x snap-mandatory"
          }`}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="w-[165px] shrink-0 snap-start sm:w-[195px] lg:w-[210px]"
            >
              <MovieCard item={item} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
