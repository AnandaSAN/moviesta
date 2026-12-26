import { Lato } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
});

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${lato.className} public-theme flex min-h-screen flex-col bg-canvas text-white`}
    >
      <Suspense fallback={<div className="h-16 bg-canvas lg:h-20" />}>
        <Header />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
