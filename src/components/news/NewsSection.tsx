"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Newspaper } from "lucide-react";

import { NewsCard } from "@/components/news/NewsCard";
import { NewsFilter } from "@/components/news/NewsFilter";
import { Button } from "@/components/ui/button";
import type { NewsCategory, NewsItem } from "@/data/types";

const MAX_HOMEPAGE_ITEMS = 6;

export function NewsSection({ initialNews }: { initialNews: NewsItem[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<NewsCategory | "All">("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialNews
      .filter((item) => category === "All" || item.category === category)
      .filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.excerpt.toLowerCase().includes(q)
      )
      .slice(0, MAX_HOMEPAGE_ITEMS);
  }, [initialNews, search, category]);

  return (
    <section id="news" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
              Berita
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
              Berita Terbaru
            </h2>
          </div>
          <NewsFilter
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
          />
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border py-16 text-center">
            <Newspaper className="size-8 text-ink-soft" />
            <p className="font-medium text-ink-soft">Tidak ada berita yang cocok.</p>
            <p className="text-sm text-ink-soft">
              Coba kata kunci atau kategori lain.
            </p>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline-navy">
            <Link href="/news">Lihat Semua Berita</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}