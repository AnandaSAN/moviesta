"use client";

import { useEffect, useRef, useState } from "react";
import { Film } from "lucide-react";
import { ImageKind, imageSources } from "@/lib/images";

interface SafeImageProps {
  /** TMDB image path, e.g. "/abc.jpg". */
  path: string | null;
  kind: ImageKind;
  /** Rendered width, as in the HTML `sizes` attribute. */
  sizes: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

function SafeImageInner({
  path,
  kind,
  sizes,
  alt,
  className = "",
  fallbackLabel,
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The image may already have failed before React attached onError
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      const raf = window.requestAnimationFrame(() => setHasError(true));
      return () => window.cancelAnimationFrame(raf);
    }
  }, []);

  if (!path || hasError) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className={`flex select-none flex-col items-center justify-center overflow-hidden bg-panel p-2 text-center text-white/70 ${className}`}
      >
        <Film className="h-8 w-8 max-h-full max-w-full" strokeWidth={1.5} />
        {fallbackLabel && (
          <span aria-hidden="true" className="mt-2 line-clamp-3 text-xs font-bold text-white">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-panel ${className}`}>
      {/* TMDB already serves resized images, so the Next.js optimizer would only add work */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        {...imageSources(path, kind)}
        sizes={sizes}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        draggable={false}
        onError={() => setHasError(true)}
        // Wide screens crop backdrops vertically: keep the top, where faces usually are
        className={`h-full w-full select-none object-cover ${kind === "backdrop" ? "object-top" : ""}`}
      />
    </div>
  );
}

export function SafeImage(props: SafeImageProps) {
  return <SafeImageInner key={props.path} {...props} />;
}
