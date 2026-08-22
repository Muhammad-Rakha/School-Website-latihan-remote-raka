"use client";

import { Search } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import type { NewsCategory } from "@/data/types";

export const CATEGORY_OPTIONS: { value: NewsCategory | "All"; label: string }[] = [
  { value: "All", label: "Semua" },
  { value: "Academic", label: "Akademik" },
  { value: "Achievement", label: "Prestasi" },
  { value: "Activity", label: "Kegiatan" },
  { value: "Announcement", label: "Pengumuman" },
  { value: "Extracurricular", label: "Ekstrakurikuler" },
  { value: "Environment", label: "Lingkungan" },
];

interface NewsFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: NewsCategory | "All";
  onCategoryChange: (value: NewsCategory | "All") => void;
}

export function NewsFilter({
  search,
  onSearchChange,
  category,
  onCategoryChange,
}: NewsFilterProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-soft" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari judul atau isi berita..."
          className="pl-10"
        />
      </div>

      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {CATEGORY_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onCategoryChange(opt.value)}
            className={cn(
              "shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors",
              category === opt.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-ink-soft hover:bg-sky-100 hover:text-navy-900"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}