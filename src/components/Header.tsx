"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronDown, Clapperboard, Heart, Search, Tv, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useMoviesta } from "@/context/MoviestaContext";

const NAV_ITEMS = [
  { href: "/catalog?type=series", label: "Series", icon: Tv },
  { href: "/catalog?type=movie", label: "Film", icon: Clapperboard },
  { href: "/favorites", label: "Daftar Saya", icon: Heart },
];

export function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { favorites, isHydrated } = useMoviesta();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    const [path, query] = href.split("?");
    if (pathname !== path) return false;
    return !query || searchParams.get("type") === new URLSearchParams(query).get("type");
  };

  const favoriteCount = isHydrated ? favorites.length : 0;

  return (
    <header className="sticky top-0 z-40 bg-canvas">
      <div className="public-container flex h-16 items-center gap-8 lg:h-20 lg:gap-16">
        <BrandLogo />

        <nav aria-label="Navigasi utama" className="hidden items-center gap-10 md:flex lg:gap-16">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-base transition hover:text-white ${
                isActive(item.href) ? "font-bold text-white" : "text-white/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 sm:gap-5">
          <Link
            href="/catalog"
            aria-label="Cari film atau series"
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <Search className="h-5 w-5" />
          </Link>

          <div ref={menuRef} className="relative">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="header-menu"
              aria-label="Menu"
              className="flex items-center gap-2 rounded-full"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c5cae9] text-primary">
                <UserRound className="h-5 w-5" />
              </span>
              <ChevronDown
                className={`h-5 w-5 transition-transform ${menuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {menuOpen && (
              <nav
                id="header-menu"
                aria-label="Menu pengguna"
                className="absolute right-0 top-full mt-3 w-52 rounded-md bg-canvas py-2 shadow-xl shadow-black/60 ring-1 ring-white/10"
              >
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isFavorites = item.href === "/favorites";
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-2.5 text-sm transition hover:bg-white/10 ${
                        isFavorites ? "" : "md:hidden"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                      {isFavorites && favoriteCount > 0 && (
                        <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs font-bold">
                          {favoriteCount}
                        </span>
                      )}
                    </Link>
                  );
                })}
                <Link
                  href="/catalog"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm transition hover:bg-white/10"
                >
                  <Search className="h-4 w-4" />
                  <span>Semua Katalog</span>
                </Link>
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
