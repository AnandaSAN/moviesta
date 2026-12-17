import Link from "next/link";
import { Film } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-[#080a0f]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <Link href="/" className="inline-flex items-center gap-2 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500 text-white">
                <Film className="h-4 w-4" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                Movi<span className="text-rose-500">esta</span>
              </span>
            </Link>
            <p className="max-w-md text-sm text-slate-400">
              Prototipe platform streaming modern untuk portofolio. Dibangun dengan Next.js
              App Router, TypeScript, Tailwind CSS, dan penyimpanan lokal browser.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
            <Link href="/" className="hover:text-rose-400 transition">
              Beranda
            </Link>
            <Link href="/catalog" className="hover:text-rose-400 transition">
              Katalog
            </Link>
            <Link href="/favorites" className="hover:text-rose-400 transition">
              Favorit
            </Link>
            <Link href="/admin" className="hover:text-rose-400 transition">
              Panel Admin
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800/70 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>Moviesta Demo Prototype &bull; Tidak ada streaming video sungguhan.</p>
          <p>Data katalog &amp; favorit tersimpan di localStorage browser Anda.</p>
        </div>
      </div>
    </footer>
  );
}
