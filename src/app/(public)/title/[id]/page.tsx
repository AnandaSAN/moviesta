"use client";

import Link from "next/link";
import { Film } from "lucide-react";
import { useParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { EmptyState } from "@/components/EmptyState";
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
      <div className="h-[420px] animate-pulse bg-panel lg:h-[600px]" />
    );
  }

  if (!item) {
    return (
      <EmptyState
        icon={Film}
        headingLevel="h1"
        title="Judul Tidak Ditemukan"
        description={"Judul ini tidak ada di katalog atau sudah dihapus."}
      >
        <Link
          href="/catalog"
          className="rounded-full bg-primary px-6 py-2.5 font-bold transition hover:bg-primary-hover"
        >
          Jelajahi Katalog
        </Link>
        <Link
          href="/"
          className="rounded-full bg-panel px-6 py-2.5 font-bold transition hover:bg-[#40464a]"
        >
          Ke Beranda
        </Link>
      </EmptyState>
    );
  }

  return <TitleDetails item={item} recommendations={recommendations} />;
}

export default function TitleDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="h-[420px] animate-pulse bg-panel lg:h-[600px]" />
      }
    >
      <TitleDetailContent />
    </Suspense>
  );
}
