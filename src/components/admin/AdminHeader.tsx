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
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/15 bg-canvas/90 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        {onOpenMobileSidebar && (
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka navigasi admin"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-white/90 lg:hidden hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <div className="hidden items-center gap-2 sm:flex">
          <ShieldCheck className="h-4 w-4 text-white" />
          <span className="text-sm font-bold text-white">
            Panel Pengelolaan Katalog
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="hidden sm:inline-flex rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-white/50 hover:text-white"
        >
          Lihat Public
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-white/50 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Keluar Demo</span>
        </button>
      </div>
    </header>
  );
}
