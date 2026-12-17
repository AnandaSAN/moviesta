"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Film, Heart, Menu, Search, ShieldCheck, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { useMoviesta } from "@/context/MoviestaContext";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { favorites, isHydrated } = useMoviesta();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState("");

  const navItems = [
    { href: "/", label: "Beranda" },
    { href: "/catalog", label: "Katalog" },
    { href: "/favorites", label: "Favorit" },
  ];

  const handleQuickSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = quickSearch.trim();
    setMobileMenuOpen(false);
    if (trimmed) {
      router.push(`/catalog?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/catalog");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0b0e14]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white transition hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500 text-white shadow-lg shadow-rose-500/25">
            <Film className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight">
            Movi<span className="text-rose-500">esta</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.href === "/favorites" && (
                  <Heart
                    className={`h-4 w-4 ${
                      active ? "fill-rose-500 text-rose-500" : "text-slate-400"
                    }`}
                  />
                )}
                <span>{item.label}</span>
                {item.href === "/favorites" && isHydrated && favorites.length > 0 && (
                  <span className="ml-0.5 rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white">
                    {favorites.length}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Search + Admin */}
        <div className="hidden md:flex items-center gap-3">
          <form onSubmit={handleQuickSearch} className="relative">
            <label htmlFor="header-search" className="sr-only">
              Cari film atau series
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="header-search"
              type="search"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder="Cari judul..."
              className="w-48 lg:w-60 rounded-full border border-slate-700/80 bg-[#121722] py-1.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-rose-500 focus:outline-none"
            />
          </form>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#121722] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-rose-500/60 hover:text-white"
          >
            <ShieldCheck className="h-4 w-4 text-rose-400" />
            <span>Panel Admin</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-[#121722] p-2 text-slate-200 md:hidden hover:text-white"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-800 bg-[#0b0e14] px-4 py-4 md:hidden space-y-4">
          <form onSubmit={handleQuickSearch} className="relative">
            <label htmlFor="mobile-header-search" className="sr-only">
              Cari film atau series
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="mobile-header-search"
              type="search"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder="Cari film atau series..."
              className="w-full rounded-lg border border-slate-700 bg-[#121722] py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-rose-500 focus:outline-none"
            />
          </form>

          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-rose-500/15 text-rose-400"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.href === "/favorites" && isHydrated && favorites.length > 0 && (
                    <span className="rounded-full bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white">
                      {favorites.length}
                    </span>
                  )}
                </Link>
              );
            })}
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-lg border border-slate-800 bg-[#121722] px-3 py-2.5 text-sm font-medium text-slate-200 hover:border-rose-500/60"
            >
              <ShieldCheck className="h-4 w-4 text-rose-400" />
              <span>Panel Admin Demo</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
