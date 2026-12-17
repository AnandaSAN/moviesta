"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Film } from "lucide-react";
import { Suspense } from "react";
import { TitleForm } from "@/components/admin/TitleForm";
import { useMoviesta } from "@/context/MoviestaContext";
import { TitleFormValues } from "@/types/moviesta";

function EditTitleContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { getTitleById, updateTitle, isHydrated } = useMoviesta();

  const id = typeof params?.id === "string" ? params.id : "";
  const existing = getTitleById(id);

  const handleUpdate = (values: TitleFormValues) => {
    updateTitle(id, values);
    router.push("/admin/titles");
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="h-12 w-64 animate-pulse rounded-xl bg-[#121722]" />
        <div className="h-96 animate-pulse rounded-2xl bg-[#121722]" />
      </div>
    );
  }

  if (!existing) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-2xl border border-slate-800 bg-[#121722] p-10 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
          <Film className="h-7 w-7" />
        </div>
        <h1 className="text-xl font-bold text-white">Judul Tidak Ditemukan</h1>
        <p className="mt-2 text-sm text-slate-400">
          Judul dengan ID <code className="text-rose-300">{id}</code> tidak ada di
          katalog.
        </p>
        <Link
          href="/admin/titles"
          className="mt-6 rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400"
        >
          Kembali ke Katalog Admin
        </Link>
      </div>
    );
  }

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
          Edit: {existing.title}
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Perbarui informasi konten atau status unggulan di bawah ini.
        </p>
      </div>

      <TitleForm
        initialData={existing}
        submitLabel="Simpan Perubahan"
        onSubmit={handleUpdate}
      />
    </div>
  );
}

export default function EditTitlePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl space-y-4">
          <div className="h-12 w-64 animate-pulse rounded-xl bg-[#121722]" />
          <div className="h-96 animate-pulse rounded-2xl bg-[#121722]" />
        </div>
      }
    >
      <EditTitleContent />
    </Suspense>
  );
}
