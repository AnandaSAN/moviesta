"use client";

import { useEffect, useRef, useState } from "react";
import { Film } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: "poster" | "backdrop";
}

function SafeImageInner({
  src,
  alt,
  className = "",
  fallbackLabel,
  variant = "poster",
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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#19202e] via-[#121722] to-[#0b0e14] text-slate-400 select-none p-4 text-center ${className}`}
      >
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400">
          <Film className="h-6 w-6" />
        </div>
        <span className="text-xs font-medium text-slate-300 line-clamp-2 max-w-[16ch]">
          {fallbackLabel || alt}
        </span>
        <span className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">
          {variant === "backdrop" ? "Backdrop Tidak Tersedia" : "Poster Tidak Tersedia"}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#121722] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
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
