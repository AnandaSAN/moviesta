"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, MouseEvent, ReactNode, useEffect, useRef, useState } from "react";

interface ContentRowProps {
  title: string;
  children: ReactNode;
  /** Rendered above the scroller, positioned against the row, so it is never clipped. */
  overlay?: ReactNode;
  onScroll?: () => void;
}

const ARROW_CLASS =
  "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-panel transition hover:bg-panel-hover sm:flex";

export function ContentRow({ title, children, overlay, onScroll }: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const didDragRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  const updateArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setCanScroll((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  };

  // Observing again reports the size at once, so the arrows also follow added or removed items
  const itemCount = Children.count(children);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    return () => observer.disconnect();
  }, [itemCount]);

  const scrollByPage = (direction: 1 | -1) => {
    const el = scrollRef.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current || e.button !== 0) return;
    isDownRef.current = true;
    didDragRef.current = false;
    startXRef.current = e.pageX;
    scrollLeftRef.current = scrollRef.current.scrollLeft;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current || !scrollRef.current) return;
    const walk = e.pageX - startXRef.current;
    if (!didDragRef.current && Math.abs(walk) <= 6) return;
    didDragRef.current = true;
    setIsDragging(true);
    e.preventDefault();
    scrollRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const stopDragging = () => {
    isDownRef.current = false;
    setIsDragging(false);
  };

  // A drag that ends on a card must not open it
  const handleClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (!didDragRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    didDragRef.current = false;
  };

  return (
    <section className="public-container">
      <h2 className="text-xl font-bold sm:text-2xl lg:text-[2rem]">{title}</h2>

      <div data-row className="relative mt-5 lg:mt-8">
        <div
          ref={scrollRef}
          onScroll={() => {
            updateArrows();
            onScroll?.();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onClickCapture={handleClickCapture}
          onDragStart={(e) => e.preventDefault()}
          className={`no-scrollbar flex select-none gap-4 overflow-x-auto lg:gap-6 ${
            isDragging ? "cursor-grabbing" : "snap-x snap-mandatory"
          }`}
        >
          {children}
        </div>

        {canScroll.left && (
          <button
            type="button"
            onClick={() => scrollByPage(-1)}
            aria-label={`Geser ${title} ke kiri`}
            className={`${ARROW_CLASS} -left-5`}
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        {canScroll.right && (
          <button
            type="button"
            onClick={() => scrollByPage(1)}
            aria-label={`Geser ${title} ke kanan`}
            className={`${ARROW_CLASS} -right-5`}
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        )}

        {overlay}
      </div>
    </section>
  );
}
