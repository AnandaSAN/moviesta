"use client";

import { useEffect, useRef, useState } from "react";
import { Film } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: "poster" | "backdrop";
  priority?: boolean;
}

function SafeImageInner({
  src,
  alt,
  className = "",
  fallbackLabel,
  variant = "poster",
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      const raf = window.requestAnimationFrame(() => setHasError(true));
      return () => window.cancelAnimationFrame(raf);
    }
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-panel text-white/70 select-none p-4 text-center ${className}`}
      >
        <Film className="mb-2 h-8 w-8" strokeWidth={1.5} />
        <span className="text-xs font-medium text-white line-clamp-2 max-w-[16ch]">
          {fallbackLabel || alt}
        </span>
        <span className="mt-1 text-[11px]">
          {variant === "backdrop" ? "Backdrop tidak tersedia" : "Poster tidak tersedia"}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-panel ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        draggable={false}
        onError={() => setHasError(true)}
        className="h-full w-full select-none object-cover"
      />
    </div>
  );
}

export function SafeImage(props: SafeImageProps) {
  return <SafeImageInner key={props.src} {...props} />;
}
