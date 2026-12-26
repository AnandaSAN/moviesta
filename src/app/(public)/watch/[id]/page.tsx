"use client";

import Link from "next/link";
import { Film } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { EmptyState } from "@/components/EmptyState";
import { VideoPlayerDemo } from "@/components/VideoPlayerDemo";
import { useMoviesta } from "@/context/MoviestaContext";

function WatchContent() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const { getTitleById, isHydrated } = useMoviesta();

  const id = typeof params?.id === "string" ? params.id : "";
  const item = getTitleById(id);

  const seasonParam = searchParams.get("season")
    ? Number(searchParams.get("season"))
    : undefined;
  const episodeParam = searchParams.get("episode")
    ? Number(searchParams.get("episode"))
    : undefined;

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="aspect-video w-full animate-pulse rounded-2xl bg-[#121722]" />
      </div>
    );
  }

  if (!item) {
    return (
      <EmptyState
        icon={Film}
        headingLevel="h1"
        title="Video Tidak Ditemukan"
        description={"Judul ini tidak ada di katalog atau sudah dihapus."}
      >
        <Link
          href="/catalog"
          className="rounded-full bg-primary px-6 py-2.5 font-bold transition hover:bg-primary-hover"
        >
          Jelajahi Katalog
        </Link>
      </EmptyState>
    );
  }

  return (
    <VideoPlayerDemo
      key={`${item.id}-${seasonParam}-${episodeParam}`}
      item={item}
      seasonParam={seasonParam}
      episodeParam={episodeParam}
    />
  );
}

export default function WatchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="aspect-video w-full animate-pulse rounded-2xl bg-[#121722]" />
        </div>
      }
    >
      <WatchContent />
    </Suspense>
  );
}
