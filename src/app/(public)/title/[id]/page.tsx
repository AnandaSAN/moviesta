"use client";

import Link from "next/link";
import { Film } from "lucide-react";
import { useParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { TitleDetails } from "@/components/TitleDetails";
import { useMoviesta } from "@/context/MoviestaContext";

function TitleDetailContent() {
  const params = useParams<{ id: string }>();
  const { titles, getTitleById, isHydrated } = useMoviesta();

  const id = typeof params?.id === "string" ? params.id : "";
  const item = getTitleById(id);

  const recommendations = useMemo(() => {
    if (!item) return [];
    return titles
      .filter(
        (other) =>
          other.id !== item.id &&
          other.genres.some((g) => item.genres.includes(g))
      )
      .slice(0, 5);
  }, [titles, item]);

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-80 animate-pulse rounded-2xl bg-[#121722]" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
          <Film className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-white">Judul Tidak Ditemukan</h1>
        <p className="mt-2 text-sm text-slate-400">
          Judul dengan ID <code className="text-rose-300">{id}</code> tidak ada di
          katalog atau telah dihapus oleh admin.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/catalog"
            className="rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400"
          >
            Jelajahi Katalog
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-slate-700 bg-[#121722] px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:text-white"
          >
            Ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return <TitleDetails item={item} recommendations={recommendations} />;
}

export default function TitleDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-80 animate-pulse rounded-2xl bg-[#121722]" />
        </div>
      }
    >
      <TitleDetailContent />
    </Suspense>
  );
}
