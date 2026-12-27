"use client";

import Link from "next/link";
import { PlusCircle, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { TitleTable } from "@/components/admin/TitleTable";
import { SearchBar } from "@/components/SearchBar";
import { useMoviesta } from "@/context/MoviestaContext";
import { CatalogTitle } from "@/types/moviesta";

export function AdminTitlesClient() {
  const { titles, isLoadingTitles, toggleFeatured, removeFromCatalog, resetCatalog } =
    useMoviesta();
  const [query, setQuery] = useState("");
  const [pendingRemoval, setPendingRemoval] = useState<CatalogTitle | null>(null);
  const [isConfirmingReset, setIsConfirmingReset] = useState(false);

  const filteredTitles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return titles;
    return titles.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.genres.some((genre) => genre.toLowerCase().includes(q))
    );
  }, [titles, query]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Kelola Katalog</h1>
          <p className="mt-1 text-white/70">
            Pilih judul yang tampil di situs dan yang jadi unggulan di beranda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsConfirmingReset(true)}
            className="inline-flex items-center gap-2 rounded-full bg-panel px-5 py-2.5 text-sm font-bold transition hover:bg-panel-hover"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Katalog
          </button>
          <Link
            href="/admin/titles/new"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold transition hover:bg-primary-hover"
          >
            <PlusCircle className="h-4 w-4" />
            Tambah Judul
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <SearchBar
            id="admin-titles-search"
            value={query}
            onChange={setQuery}
            placeholder="Cari judul atau genre di katalog..."
          />
        </div>
        <p role="status" className="text-sm text-white/70">
          {isLoadingTitles
            ? "Memuat judul..."
            : `${filteredTitles.length} dari ${titles.length} judul`}
        </p>
      </div>

      {filteredTitles.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/20 p-12 text-center text-white/70">
          {titles.length === 0
            ? "Katalog masih kosong. Tambahkan judul dari TMDB."
            : "Tidak ada judul yang sesuai dengan pencarian."}
        </p>
      ) : (
        <TitleTable
          titles={filteredTitles}
          onToggleFeatured={toggleFeatured}
          onRequestRemove={setPendingRemoval}
        />
      )}

      {pendingRemoval && (
        <ConfirmDialog
          title="Keluarkan dari katalog?"
          description={`"${pendingRemoval.title}" tidak akan tampil lagi di katalog dan beranda. Anda bisa menambahkannya kembali kapan saja.`}
          confirmLabel="Keluarkan"
          onCancel={() => setPendingRemoval(null)}
          onConfirm={() => {
            removeFromCatalog(pendingRemoval.id);
            setPendingRemoval(null);
          }}
        />
      )}
      {isConfirmingReset && (
        <ConfirmDialog
          title="Reset katalog?"
          description="Semua judul yang Anda tambah, keluarkan, atau jadikan unggulan akan kembali ke pilihan awal. Tindakan ini tidak bisa dibatalkan."
          confirmLabel="Reset"
          onCancel={() => setIsConfirmingReset(false)}
          onConfirm={() => {
            resetCatalog();
            setIsConfirmingReset(false);
          }}
        />
      )}
    </div>
  );
}
