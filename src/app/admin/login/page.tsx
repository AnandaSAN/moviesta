"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Film, Info, ShieldCheck } from "lucide-react";
import { FormEvent, useEffect } from "react";
import { useMoviesta } from "@/context/MoviestaContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { isAdminLoggedIn, isHydrated, loginAdminDemo } = useMoviesta();

  useEffect(() => {
    if (isHydrated && isAdminLoggedIn) {
      router.replace("/admin");
    }
  }, [isHydrated, isAdminLoggedIn, router]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    loginAdminDemo();
    router.push("/admin");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b0e14] px-4 py-12">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-slate-800/90 bg-[#121722] p-6 shadow-2xl sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500 text-white shadow-lg shadow-rose-500/25">
            <Film className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Moviesta Admin Demo
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Gerbang simulasi untuk mengelola katalog film &amp; series.
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs text-amber-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>
            Ini adalah login simulasi (tanpa autentikasi backend atau kredensial
            sungguhan). Semua perubahan katalog tersimpan di localStorage browser Anda.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-[#19202e] p-3.5 text-xs text-slate-300">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Peran Demo</span>
              <span className="font-semibold text-white">Admin Katalog</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="text-slate-400">Penyimpanan</span>
              <span className="font-semibold text-rose-300">Browser localStorage</span>
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:bg-rose-400 active:scale-[0.99]"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Masuk ke Panel Admin Demo</span>
          </button>
        </form>

        <div className="border-t border-slate-800 pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Beranda Public</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
