"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { usePosterModal } from "@/components/shared/PosterModalContext";
import type { Poster } from "@/data/types";
import { cn } from "@/lib/utils";

const PosterScene = dynamic(
  () => import("@/components/three/PosterScene").then((mod) => mod.PosterScene),
  { ssr: false }
);

const AUTOPLAY_MS = 5000;
const RESUME_DELAY_MS = 6000;
const STORAGE_KEY = "smpn1-sedati-poster-seen";

export function PosterModal({ posters }: { posters: Poster[] }) {
  const { isOpen, setOpen, open } = usePosterModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const resumeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-open once per browser (localStorage persists the "seen" flag).
  useEffect(() => {
    if (posters.length === 0) return;
    try {
      const seen = window.localStorage.getItem(STORAGE_KEY);
      if (seen) return;
      const timer = setTimeout(() => {
        open();
        window.localStorage.setItem(STORAGE_KEY, "1");
      }, 900);
      return () => clearTimeout(timer);
    } catch {
      // localStorage unavailable (e.g. private browsing) — skip auto-open silently.
    }
  }, [open, posters.length]);

  // Autoplay while open and not paused.
  useEffect(() => {
    if (!isOpen || paused || posters.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % posters.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(interval);
  }, [isOpen, paused, posters.length]);

  // Keyboard navigation while open.
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") goTo(activeIndex + 1);
      if (e.key === "ArrowLeft") goTo(activeIndex - 1);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex]);

  function goTo(index: number) {
    if (posters.length === 0) return;
    setActiveIndex(((index % posters.length) + posters.length) % posters.length);
    setPaused(true);
    if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
    resumeTimeout.current = setTimeout(() => setPaused(false), RESUME_DELAY_MS);
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setActiveIndex(0);
      }}
    >
      <DialogContent
        className="h-[85vh] w-[95vw] max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-navy-950 p-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <DialogTitle className="sr-only">Poster Sekolah SMPN 1 Sedati</DialogTitle>
        <DialogDescription className="sr-only">
          Informasi dan pengumuman terbaru SMPN 1 Sedati dalam bentuk poster
          interaktif. Gunakan tombol panah atau titik navigasi untuk berpindah
          poster.
        </DialogDescription>

        <div className="relative h-full w-full">
          {isOpen && (
            <PosterScene posters={posters} activeIndex={activeIndex} onSelect={goTo} />
          )}

          <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center px-6">
            <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/80 uppercase backdrop-blur-sm">
              {posters[activeIndex]?.title}
            </span>
          </div>

          <button
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Poster sebelumnya"
            className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:left-5"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Poster berikutnya"
            className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:right-5"
          >
            <ChevronRight className="size-5" />
          </button>

          <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2">
            {posters.map((poster, index) => (
              <button
                key={poster.id}
                onClick={() => goTo(index)}
                aria-label={`Ke poster: ${poster.title}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  index === activeIndex
                    ? "w-7 bg-accent"
                    : "w-2 bg-white/40 hover:bg-white/60"
                )}
              />
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}