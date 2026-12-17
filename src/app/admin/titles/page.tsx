"use client";

import Link from "next/link";
import { PlusCircle, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { TitleTable } from "@/components/admin/TitleTable";
import { useMoviesta } from "@/context/MoviestaContext";
import { Title } from "@/types/moviesta";

export default function AdminTitlesPage() {
  const { titles, toggleFeatured, deleteTitle, resetCatalog } = useMoviesta();
  const [query, setQuery] = useState("");
  const [pendingDelete, setPendingDelete] = useState<Title | null>(null);

  const filteredTitles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return titles;
    return titles.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.genres.some((g) => g.toLowerCase().includes(q))
    );
  }, [titles, query]);

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    deleteTitle(pendingDelete.id);
    setPendingDelete(null);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Pengelolaan Katalog
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Tambah, edit, hapus, atau tandai judul sebagai konten unggulan di beranda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={resetCatalog}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#121722] px-3.5 py-2.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Data Awal</span>
          </button>

          <Link
            href="/admin/titles/new"
            className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition hover:bg-rose-400"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Tambah Judul</span>
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <SearchBar
            id="admin-titles-search"
            value={query}
            onChange={setQuery}
            placeholder="Cari judul atau genre di admin..."
          />
        </div>
        <p className="text-xs font-medium text-slate-400">
          Menampilkan <span className="text-white">{filteredTitles.length}</span> dari{" "}
          <span className="text-white">{titles.length}</span> judul
        </p>
      </div>

      <TitleTable
        titles={filteredTitles}
        onToggleFeatured={toggleFeatured}
        onRequestDelete={(item) => setPendingDelete(item)}
      />

      <DeleteConfirmDialog
        isOpen={pendingDelete !== null}
        titleName={pendingDelete?.title ?? ""}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
