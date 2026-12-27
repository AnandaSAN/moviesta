import type { Metadata } from "next";
import { Lato } from "next/font/google";
import { MoviestaProvider } from "@/context/MoviestaContext";
import { DEFAULT_CURATION } from "@/data/curation";
import { getTitles } from "@/lib/tmdb";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Moviesta: Jelajahi Film & Series Pilihan",
    template: "%s | Moviesta",
  },
  description:
    "Katalog film dan series pilihan dengan sinopsis, daftar episode, dan trailer. Proyek portofolio dengan data dari TMDB.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { titles } = await getTitles(DEFAULT_CURATION.map((item) => item.id));

  return (
    <html lang="id" className={`${lato.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas text-white">
        <MoviestaProvider initialTitles={titles}>{children}</MoviestaProvider>
      </body>
    </html>
  );
}
