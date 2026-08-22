"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronDown, Image as ImageIcon, Leaf, Search, TreePine } from "lucide-react";
import React from "react";
import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { FloatingLeaves } from "@/components/home/FloatingLeaves";
import { usePosterModal } from "@/components/shared/PosterModalContext";
import { Button } from "@/components/ui/button";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function HeroSection() {
  const { open: openPoster } = usePosterModal();
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/news?search=${encodeURIComponent(trimmed)}` : "/news");
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <PlaceholderImage tone="leaf" icon={TreePine} />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/55 to-navy-950/90" />
      </div>

      <FloatingLeaves />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 pt-24 pb-16 text-center sm:px-6"
      >
        <motion.span
          variants={item}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-sky-100 uppercase backdrop-blur-sm"
        >
          <Leaf className="size-3.5 text-leaf-500" />
          Sekolah Adiwiyata Mandiri
        </motion.span>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          SMPN 1 Sedati
        </motion.h1>

        <motion.p
          variants={item}
          className="max-w-xl text-lg text-sky-100/90 sm:text-xl"
        >
          Sekolah yang hijau, unggul, berkarakter, dan berprestasi di
          Kecamatan Sedati, Sidoarjo.
        </motion.p>

        <motion.form
          variants={item}
          onSubmit={handleSearch}
          className="mt-2 flex w-full max-w-xl items-center gap-2 rounded-full border border-white/25 bg-white/10 p-2 shadow-lg backdrop-blur-md"
        >
          <Search className="ml-2 size-5 shrink-0 text-white/70" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari berita, pengumuman, atau info sekolah..."
            className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/60 outline-none"
          />
          <Button type="submit" variant="accent" size="sm" className="shrink-0">
            Cari
          </Button>
        </motion.form>

        <motion.div
          variants={item}
          className="mt-2 flex flex-col gap-3 sm:flex-row"
        >
          <Button asChild variant="outline" size="lg">
            <Link href="/#about">Lihat Profil Sekolah</Link>
          </Button>
          <Button variant="accent" size="lg" onClick={openPoster} className="gap-2">
            <ImageIcon className="size-4.5" />
            Buka Poster
          </Button>
        </motion.div>
      </motion.div>

      <Link
        href="#about"
        aria-label="Gulir ke bawah"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ChevronDown className="size-7" />
        </motion.span>
      </Link>
    </section>
  );
}