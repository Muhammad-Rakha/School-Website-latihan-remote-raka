"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Newspaper } from "lucide-react";

import { NewsCard } from "@/components/news/NewsCard";
import { NewsFilter } from "@/components/news/NewsFilter";
import type { NewsCategory, NewsItem } from "@/data/types";

export function NewsPageContent({ initialNews }: { initialNews: NewsItem[] }) {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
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
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [initialNews, search, category]);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
          Berita
        </span>
        <h1 className="mt-2 font-display text-4xl font-semibold text-navy-900">
          Semua Berita
        </h1>
        <p className="mt-3 text-ink-soft">
          Informasi terkini seputar kegiatan, prestasi, dan pengumuman SMPN 1
          Sedati.
        </p>
      </div>

      <div className="mt-8">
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
        <div className="mt-10 flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border py-20 text-center">
          <Newspaper className="size-8 text-ink-soft" />
          <p className="font-medium text-ink-soft">Tidak ada berita yang cocok.</p>
          <p className="text-sm text-ink-soft">Coba kata kunci atau kategori lain.</p>
        </div>
      )}
    </div>
  );
}