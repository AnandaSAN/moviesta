"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronDown, Clapperboard, Heart, LayoutGrid, Search, Tv, UserRound } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { SearchDialog } from "@/components/SearchDialog";
import { useMoviesta } from "@/context/MoviestaContext";
import { useDismiss } from "@/lib/useDismiss";

const NAV_ITEMS = [
  { href: "/series", type: "series", label: "Series", icon: Tv },
  { href: "/film", type: "movie", label: "Film", icon: Clapperboard },
  { href: "/favorites", label: "Daftar Saya", icon: Heart },
];

export function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { favorites, isHydrated } = useMoviesta();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useDismiss(menuOpen, setMenuOpen, menuRef, menuButtonRef);

  // "/" or Ctrl+K opens the search from any page
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isTyping =
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable || e.target.matches("input, textarea, select"));
      const isShortcut =
        (e.key === "/" && !isTyping) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey));
      if (!isShortcut || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      setSearchOpen(true);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // The filtered catalog still belongs to the Film or Series section
  const isActive = (item: { href: string; type?: string }) =>
    pathname === item.href ||
    (pathname === "/catalog" && !!item.type && searchParams.get("type") === item.type);

  // The catalog has its own search field, so the header only shows the icon there
  const showSearchField = pathname !== "/catalog";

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
              aria-current={isActive(item) ? "page" : undefined}
              className={`text-base transition hover:text-white ${
                isActive(item) ? "font-bold text-white" : "text-white/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Cari film atau series"
            aria-haspopup="dialog"
            aria-keyshortcuts="/ Control+K"
            className={`flex h-10 w-10 items-center justify-center gap-3 rounded-full text-white/80 transition hover:bg-white/10 hover:text-white ${
              showSearchField
                ? "lg:w-56 lg:justify-start lg:border lg:border-white/20 lg:bg-panel lg:px-4 lg:hover:border-white/50 lg:hover:bg-panel xl:w-72"
                : ""
            }`}
          >
            <Search className="h-5 w-5 shrink-0" />
            {showSearchField && (
              <>
                <span className="hidden text-sm lg:inline">Cari film atau series</span>
                <kbd className="ml-auto hidden rounded border border-white/30 px-1.5 font-sans text-xs leading-5 text-white/70 lg:inline">
                  /
                </kbd>
              </>
            )}
          </button>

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
                  <LayoutGrid className="h-4 w-4" />
                  <span>Semua Katalog</span>
                </Link>
              </nav>
            )}
          </div>
        </div>
      </div>

      {searchOpen && <SearchDialog onClose={closeSearch} />}
    </header>
  );
}
