import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MoviestaProvider } from "@/context/MoviestaContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Moviesta — Jelajahi Film & Series Pilihan",
  description:
    "Prototipe platform streaming modern Moviesta untuk portofolio, dibangun dengan Next.js App Router, TypeScript, dan Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b0e14] text-slate-50 selection:bg-rose-500/30 selection:text-rose-200">
        <MoviestaProvider>{children}</MoviestaProvider>
      </body>
    </html>
  );
}
