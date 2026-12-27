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
    <aside className="flex h-full w-64 flex-col border-r border-white/15 bg-canvas p-4">
      {/* Brand */}
      <Link
        href="/admin"
        onClick={onNavigate}
        className="mb-6 flex items-center gap-2.5 px-2 py-1 text-white"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
          <Film className="h-5 w-5" />
        </span>
        <div>
          <span className="block text-base font-bold leading-none tracking-tight">
            Moviesta
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-widest text-white/70">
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
                  ? "bg-primary text-white border border-transparent"
                  : "text-white/80 hover:bg-white/5 hover:text-white border border-transparent"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Back to Public */}
      <div className="mt-6 border-t border-white/15 pt-4">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-bold text-white/90 transition hover:border-white/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 text-white" />
          <span>Kembali ke Situs Public</span>
        </Link>
      </div>
    </aside>
  );
}
