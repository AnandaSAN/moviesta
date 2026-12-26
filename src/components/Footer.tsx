import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { ALL_GENRES } from "@/data/titles";

const EXPLORE_LINKS = [
  { href: "/catalog", label: "Semua Katalog" },
  { href: "/catalog?type=movie", label: "Film" },
  { href: "/catalog?type=series", label: "Series" },
  { href: "/favorites", label: "Daftar Saya" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/20">
      <div className="public-container flex flex-col gap-10 py-10 lg:flex-row lg:justify-between lg:py-16">
        <div className="space-y-4">
          <BrandLogo size="lg" />
          <p className="max-w-xs text-sm leading-relaxed text-white/70">
            Prototipe portofolio. Tidak ada streaming video sungguhan, dan data tersimpan di
            browser Anda.
          </p>
        </div>

        <div className="flex flex-col gap-10 sm:flex-row sm:gap-20 lg:gap-28">
          <nav aria-labelledby="footer-genre">
            <h2 id="footer-genre" className="font-bold">
              Genre
            </h2>
            <ul className="mt-4 grid grid-flow-col grid-cols-3 grid-rows-4 gap-x-8 gap-y-3">
              {ALL_GENRES.map((genre) => (
                <li key={genre}>
                  <Link
                    href={`/catalog?genre=${encodeURIComponent(genre)}`}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {genre}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="font-bold">
              Jelajahi
            </h2>
            <ul className="mt-4 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
