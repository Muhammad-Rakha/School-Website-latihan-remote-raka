import Link from "next/link";
import {
  Award,
  Compass,
  Image as ImageIcon,
  Images,
  Megaphone,
  Newspaper,
  ArrowRight,
} from "lucide-react";

import { readCollection } from "@/lib/database";
import { posters } from "@/data/posters";
import { news } from "@/data/news";
import { announcements } from "@/data/announcements";
import { achievements } from "@/data/achievements";
import { extracurriculars } from "@/data/extracurriculars ";
import { galleryImages } from "@/data/gallery";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [
    postersData,
    newsData,
    announcementsData,
    achievementsData,
    extracurricularsData,
    galleryData,
  ] = await Promise.all([
    readCollection("posters", posters),
    readCollection("news", news),
    readCollection("announcements", announcements),
    readCollection("achievements", achievements),
    readCollection("extracurriculars", extracurriculars),
    readCollection("gallery", galleryImages),
  ]);

  const cards = [
    { href: "/admin/poster", label: "Poster", icon: ImageIcon, count: postersData.length },
    { href: "/admin/news", label: "Berita", icon: Newspaper, count: newsData.length },
    { href: "/admin/announcements", label: "Pengumuman", icon: Megaphone, count: announcementsData.length },
    { href: "/admin/achievements", label: "Prestasi", icon: Award, count: achievementsData.length },
    { href: "/admin/extracurriculars", label: "Ekstrakurikuler", icon: Compass, count: extracurricularsData.length },
    { href: "/admin/gallery", label: "Galeri", icon: Images, count: galleryData.length },
  ] as const;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-navy-900">Dashboard</h1>
      <p className="mt-1 text-sm text-ink-soft">
        Kelola konten yang tampil di situs publik SMPN 1 Sedati.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <span className="flex size-11 items-center justify-center rounded-full bg-sky-100 text-navy-900">
                <card.icon className="size-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-navy-900">
                  {card.count}
                </p>
                <p className="text-sm text-ink-soft">{card.label}</p>
              </div>
            </div>
            <ArrowRight className="size-4 text-ink-soft transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-dashed border-border bg-white p-5 text-sm text-ink-soft">
        Data disimpan di database MySQL — perubahan langsung terlihat oleh
        semua pengunjung situs, bukan hanya di browser admin ini.
      </div>
    </div>
  );
}
