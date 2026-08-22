import Link from "next/link";
import {
  ArrowRight,
  Award,
  Compass,
  GraduationCap,
  Leaf,
  Megaphone,
  Users,
  LucideIcon,
} from "lucide-react";

import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { NewsCategory, NewsItem } from "@/data/types";

const CATEGORY_META: Record<
  NewsCategory,
  { tone: "navy" | "sky" | "leaf" | "amber"; icon: LucideIcon; label: string }
> = {
  Academic: { tone: "navy", icon: GraduationCap, label: "Akademik" },
  Achievement: { tone: "amber", icon: Award, label: "Prestasi" },
  Activity: { tone: "sky", icon: Users, label: "Kegiatan" },
  Announcement: { tone: "navy", icon: Megaphone, label: "Pengumuman" },
  Extracurricular: { tone: "sky", icon: Compass, label: "Ekstrakurikuler" },
  Environment: { tone: "leaf", icon: Leaf, label: "Lingkungan" },
};

export function NewsCard({ item }: { item: NewsItem }) {
  const meta = CATEGORY_META[item.category];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/news/${item.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <PlaceholderImage tone={meta.tone} icon={meta.icon} />
        </div>
        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-navy-900 shadow-sm">
          {formatDate(item.date)}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Badge variant="secondary" className="w-fit gap-1">
          <meta.icon className="size-3" />
          {meta.label}
        </Badge>
        <h3 className="font-display text-base leading-snug font-semibold text-navy-900">
          <Link href={`/news/${item.slug}`} className="hover:text-sky-500">
            {item.title}
          </Link>
        </h3>
        <p className="line-clamp-3 flex-1 text-sm text-ink-soft">{item.excerpt}</p>
        <Link
          href={`/news/${item.slug}`}
          className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-sky-500 hover:text-sky-400"
        >
          Baca Selengkapnya
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}