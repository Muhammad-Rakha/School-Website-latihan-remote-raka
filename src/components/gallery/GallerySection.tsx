import Link from "next/link";
import { Images, Leaf, School, Sparkles, Trees, Users } from "lucide-react";

import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { Button } from "@/components/ui/button";
import { readCollection } from "@/lib/database";
import { galleryImages as seedGalleryImages } from "@/data/gallery";

const CATEGORY_ICON = {
  Fasilitas: School,
  Kegiatan: Users,
  Lingkungan: Trees,
  Prestasi: Sparkles,
  Siswa: Leaf,
} as const;

export async function GallerySection() {
  const galleryImages = await readCollection("gallery", seedGalleryImages);
  const preview = galleryImages.slice(0, 8);

  return (
    <section id="gallery" className="scroll-mt-24 bg-sky-100/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
            Galeri
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            Momen di SMPN 1 Sedati
          </h2>
          <p className="mt-3 text-ink-soft">
            Suasana gedung, kegiatan, dan keseharian siswa yang hijau dan
            penuh semangat.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {preview.map((img) => (
            <div
              key={img.id}
              className="group aspect-square overflow-hidden rounded-xl"
            >
              <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                <PlaceholderImage tone="navy" icon={CATEGORY_ICON[img.category]} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline-navy" className="gap-2">
            <Link href="/gallery">
              <Images className="size-4" />
              Lihat Galeri
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}