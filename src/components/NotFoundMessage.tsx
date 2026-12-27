import Link from "next/link";
import { Film } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";

export function NotFoundMessage() {
  return (
    <EmptyState
      icon={Film}
      headingLevel="h1"
      title="Tidak Ditemukan"
      description="Film, series, atau halaman ini tidak ada."
    >
      <Link
        href="/catalog"
        className="rounded-full bg-primary px-6 py-2.5 font-bold transition hover:bg-primary-hover"
      >
        Jelajahi Katalog
      </Link>
      <Link
        href="/"
        className="rounded-full bg-panel px-6 py-2.5 font-bold transition hover:bg-panel-hover"
      >
        Ke Beranda
      </Link>
    </EmptyState>
  );
}
