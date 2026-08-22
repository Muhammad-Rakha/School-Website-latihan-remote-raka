import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { PosterModalProvider } from "@/components/shared/PosterModalContext";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PosterModal } from "@/components/home/PosterModal";
import { readCollection } from "@/lib/database";
import { posters as seedPosters } from "@/data/posters";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz", "SOFT", "WONK"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "SMPN 1 Sedati — Sekolah Hijau, Unggul, Berkarakter",
  description:
    "Situs resmi SMPN 1 Sedati: informasi akademik, berita, prestasi, ekstrakurikuler, dan penerimaan siswa baru.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const posters = await readCollection("posters", seedPosters);

  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${jakarta.variable} ${jbMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <PosterModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <PosterModal posters={posters} />
        </PosterModalProvider>
      </body>
    </html>
  );
}