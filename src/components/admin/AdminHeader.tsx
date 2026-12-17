"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Menu, ShieldCheck } from "lucide-react";
import { useMoviesta } from "@/context/MoviestaContext";

interface AdminHeaderProps {
  onOpenMobileSidebar?: () => void;
}

export function AdminHeader({ onOpenMobileSidebar }: AdminHeaderProps) {
  const router = useRouter();
  const { logoutAdminDemo } = useMoviesta();

  const handleLogout = () => {
    logoutAdminDemo();
    router.push("/admin/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/80 bg-[#0b0e14]/90 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        {onOpenMobileSidebar && (
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka navigasi admin"
            className="rounded-lg border border-slate-800 bg-[#121722] p-2 text-slate-200 lg:hidden hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-rose-400" />
          <span className="text-sm font-semibold text-white">
            Panel Pengelolaan Katalog
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="hidden sm:inline-flex rounded-lg border border-slate-800 bg-[#121722] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-rose-500/50 hover:text-white"
        >
          Lihat Public
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#121722] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-rose-500/50 hover:text-rose-300"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Keluar Demo</span>
        </button>
      </div>
    </header>
  );
}
