"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { TitleForm } from "@/components/admin/TitleForm";
import { useMoviesta } from "@/context/MoviestaContext";
import { TitleFormValues } from "@/types/moviesta";

export default function NewTitlePage() {
  const router = useRouter();
  const { addTitle } = useMoviesta();

  const handleCreate = (values: TitleFormValues) => {
    addTitle(values);
    router.push("/admin/titles");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          href="/admin/titles"
          className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Pengelolaan Katalog</span>
        </Link>
        <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Tambah Judul Baru
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Lengkapi informasi film atau series untuk ditambahkan ke katalog localStorage.
        </p>
      </div>

      <TitleForm submitLabel="Simpan Judul" onSubmit={handleCreate} />
    </div>
  );
}
