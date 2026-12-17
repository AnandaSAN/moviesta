"use client";

import Link from "next/link";
import { Film } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense } from "react";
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
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
          <Film className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-white">Video Demo Tidak Ditemukan</h1>
        <p className="mt-2 text-sm text-slate-400">
          Judul dengan ID <code className="text-rose-300">{id}</code> tidak tersedia.
        </p>
        <Link
          href="/catalog"
          className="mt-6 rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400"
        >
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  return (
    <VideoPlayerDemo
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
