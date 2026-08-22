"use client";

import { useMemo, useState } from "react";
import { Leaf, School, Sparkles, Trees, Users, ZoomIn } from "lucide-react";

import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/data/types";

const CATEGORY_ICON = {
  Fasilitas: School,
  Kegiatan: Users,
  Lingkungan: Trees,
  Prestasi: Sparkles,
  Siswa: Leaf,
} as const;

const CATEGORIES: (GalleryImage["category"] | "Semua")[] = [
  "Semua",
  "Fasilitas",
  "Kegiatan",
  "Lingkungan",
  "Prestasi",
  "Siswa",
];

export function GalleryPageContent({ galleryImages }: { galleryImages: GalleryImage[] }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Semua");
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  const filtered = useMemo(
    () =>
      category === "Semua"
        ? galleryImages
        : galleryImages.filter((img) => img.category === category),
    [category, galleryImages]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
          Galeri
        </span>
        <h1 className="mt-2 font-display text-4xl font-semibold text-navy-900">
          Galeri Sekolah
        </h1>
        <p className="mt-3 text-ink-soft">
          Dokumentasi gedung, kegiatan, lingkungan, dan keseharian warga SMPN
          1 Sedati.
        </p>
      </div>

      <div className="mt-8 flex gap-1.5 overflow-x-auto pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={cn(
              "shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors",
              category === c
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-ink-soft hover:bg-sky-100 hover:text-navy-900"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((img) => (
          <button
            key={img.id}
            onClick={() => setSelected(img)}
            className="group relative aspect-square overflow-hidden rounded-xl text-left"
          >
            <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
              <PlaceholderImage tone="navy" icon={CATEGORY_ICON[img.category]} />
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-navy-950/0 opacity-0 transition-all duration-300 group-hover:bg-navy-950/30 group-hover:opacity-100">
              <ZoomIn className="size-6 text-white" />
            </div>
          </button>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="w-[92vw] max-w-2xl overflow-hidden rounded-2xl border-none bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">{selected?.alt}</DialogTitle>
          <DialogDescription className="sr-only">
            Tampilan perbesar foto galeri
          </DialogDescription>
          {selected && (
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <PlaceholderImage tone="navy" icon={CATEGORY_ICON[selected.category]} label={selected.alt} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}