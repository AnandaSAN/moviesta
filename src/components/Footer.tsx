import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { MAIN_GENRES } from "@/data/genres";

// Official logo from https://www.themoviedb.org/about/logos-attribution, required by TMDB
const TMDB_LOGO_URL =
  "https://www.themoviedb.org/assets/v4/logos/v2/blue_long_2-9665a76b1ae401a510ec1e0ca40ddcb3b0cfe45f1d51b77a308fea0845885648.svg";

const EXPLORE_LINKS = [
  { href: "/catalog", label: "Semua Katalog" },
  { href: "/catalog?type=movie", label: "Film" },
  { href: "/catalog?type=series", label: "Series" },
  { href: "/favorites", label: "Daftar Saya" },
];

const GENRE_LINKS = MAIN_GENRES.map((genre) => ({
  href: `/catalog?genre=${encodeURIComponent(genre)}`,
  label: genre,
}));

const MOBILE_SECTIONS = [
  { title: "Genre", links: GENRE_LINKS },
  { title: "Jelajahi", links: EXPLORE_LINKS },
];

function TmdbCredit() {
  return (
    <>
      <a
        href="https://www.themoviedb.org"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={TMDB_LOGO_URL}
          alt="The Movie Database (TMDB)"
          width={164}
          height={12}
          loading="lazy"
        />
      </a>
      <p className="max-w-xs text-sm leading-relaxed text-white/70">
        Data dan gambar film berasal dari TMDB. This website uses TMDB and the TMDB APIs but is not
        endorsed, certified, or otherwise approved by TMDB.
      </p>
    </>
  );
}

function MobileFooter() {
  return (
    <div className="public-container py-8 sm:hidden">
      <BrandLogo size="lg" />
      <p className="mt-4 text-sm text-white/70">© 2026 Moviesta. Proyek portofolio.</p>

      <div className="mt-8">
        {MOBILE_SECTIONS.map(({ title, links }) => (
          <details key={title} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-lg [&::-webkit-details-marker]:hidden">
              {title}
              <ChevronRight className="h-6 w-6 transition-transform group-open:rotate-90 motion-reduce:transition-none" />
            </summary>
            <ul className="grid grid-cols-2 gap-x-6 pb-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block py-2.5 text-sm text-white/70">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <TmdbCredit />
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/20">
      <MobileFooter />

      <div className="public-container hidden flex-col gap-10 py-10 sm:flex lg:flex-row lg:justify-between lg:py-16">
        <div className="space-y-4">
          <BrandLogo size="lg" />
          <p className="max-w-xs text-sm leading-relaxed text-white/70">
            Proyek portofolio non-komersial. Hanya menampilkan trailer, bukan film penuh.
          </p>
          <TmdbCredit />
        </div>

        <div className="flex gap-20 lg:gap-28">
          <nav aria-labelledby="footer-genre">
            <h2 id="footer-genre" className="font-bold">
              Genre
            </h2>
            <ul className="mt-4 grid grid-flow-col grid-cols-3 grid-rows-4 gap-x-8 gap-y-3">
              {GENRE_LINKS.map((link) => (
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
