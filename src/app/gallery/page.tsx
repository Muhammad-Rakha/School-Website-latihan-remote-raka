import type { Metadata } from "next";

import { GalleryPageContent } from "@/components/gallery/GalleryPageContent";
import { galleryImages as seedGalleryImages } from "@/data/gallery";
import { readCollection } from "@/lib/database";

export const metadata: Metadata = {
  title: "Galeri — SMPN 1 Sedati",
  description: "Dokumentasi foto kegiatan, fasilitas, dan lingkungan SMPN 1 Sedati.",
};

export default async function GalleryPage() {
  const galleryImages = await readCollection("gallery", seedGalleryImages);

  return <GalleryPageContent galleryImages={galleryImages} />;
}
