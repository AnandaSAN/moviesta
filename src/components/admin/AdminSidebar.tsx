"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Film,
  LayoutDashboard,
  ListVideo,
  PlusCircle,
} from "lucide-react";

interface AdminSidebarProps {
  onNavigate?: () => void;
}

export function AdminSidebar({ onNavigate }: AdminSidebarProps) {
  const pathname = usePathname();

  const navItems = [
    {
      href: "/admin",
      label: "Dashboard",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/admin/titles",
      label: "Kelola Katalog",
      icon: ListVideo,
      exact: true,
    },
    {
      href: "/admin/titles/new",
      label: "Tambah Judul",
      icon: PlusCircle,
      exact: true,
    },
  ];

  return (
    <aside className="flex h-full w-64 flex-col border-r border-slate-800/80 bg-[#0d111a] p-4">
      {/* Brand */}
      <Link
        href="/admin"
        onClick={onNavigate}
        className="mb-6 flex items-center gap-2.5 px-2 py-1 text-white"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500 text-white shadow-lg shadow-rose-500/20">
          <Film className="h-5 w-5" />
        </span>
        <div>
          <span className="block text-base font-bold leading-none tracking-tight">
            Movi<span className="text-rose-500">esta</span>
          </span>
          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Admin Demo
          </span>
        </div>
      </Link>

      {/* Nav */}
      <nav aria-label="Navigasi Admin" className="flex-1 space-y-1">
        {navItems.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                  : "text-slate-300 hover:bg-white/5 hover:text-white border border-transparent"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Back to Public */}
      <div className="mt-6 border-t border-slate-800/80 pt-4">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#121722] px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-rose-500/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 text-rose-400" />
          <span>Kembali ke Situs Public</span>
        </Link>
      </div>
    </aside>
  );
}
