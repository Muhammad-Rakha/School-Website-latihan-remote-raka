"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { CATEGORY_OPTIONS } from "@/components/news/NewsFilter";
import type { NewsCategory, NewsItem } from "@/data/types";

export interface NewsFormValues {
  title: string;
  category: NewsCategory;
  date: string;
  image: string;
  excerpt: string;
  content: string;
  slug: string;
  author: string;
}

const EMPTY_VALUES: NewsFormValues = {
  title: "",
  category: "Announcement",
  date: new Date().toISOString().slice(0, 10),
  image: "/images/news/placeholder.jpg",
  excerpt: "",
  content: "",
  slug: "",
  author: "",
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

interface NewsFormProps {
  initial?: NewsItem;
  onSubmit: (values: NewsFormValues) => Promise<void>;
  submitLabel: string;
}

export function NewsForm({ initial, onSubmit, submitLabel }: NewsFormProps) {
  const [values, setValues] = useState<NewsFormValues>(
    initial
      ? {
          title: initial.title,
          category: initial.category,
          date: initial.date,
          image: initial.image,
          excerpt: initial.excerpt,
          content: initial.content ?? "",
          slug: initial.slug,
          author: initial.author ?? "",
        }
      : EMPTY_VALUES
  );
  const [slugTouched, setSlugTouched] = useState(!!initial);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleTitleChange(title: string) {
    setValues((prev) => ({
      ...prev,
      title,
      slug: slugTouched ? prev.slug : slugify(title),
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!values.title.trim() || !values.slug.trim() || !values.excerpt.trim()) {
      setError("Judul, slug, dan ringkasan wajib diisi.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch {
      setError("Gagal menyimpan. Coba lagi.");
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Judul</Label>
        <Input
          id="title"
          value={values.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="category">Kategori</Label>
          <Select
            value={values.category}
            onValueChange={(v) => setValues((prev) => ({ ...prev, category: v as NewsCategory }))}
          >
            <SelectTrigger id="category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORY_OPTIONS.filter((opt) => opt.value !== "All").map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="date">Tanggal</Label>
          <Input
            id="date"
            type="date"
            value={values.date}
            onChange={(e) => setValues((prev) => ({ ...prev, date: e.target.value }))}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="slug">Slug URL</Label>
        <Input
          id="slug"
          value={values.slug}
          onChange={(e) => {
            setSlugTouched(true);
            setValues((prev) => ({ ...prev, slug: slugify(e.target.value) }));
          }}
          required
        />
        <p className="text-xs text-ink-soft">/news/{values.slug || "..."}</p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="excerpt">Ringkasan</Label>
        <Textarea
          id="excerpt"
          rows={2}
          value={values.excerpt}
          onChange={(e) => setValues((prev) => ({ ...prev, excerpt: e.target.value }))}
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="content">Isi Artikel</Label>
        <Textarea
          id="content"
          rows={6}
          value={values.content}
          onChange={(e) => setValues((prev) => ({ ...prev, content: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="author">Penulis</Label>
          <Input
            id="author"
            value={values.author}
            onChange={(e) => setValues((prev) => ({ ...prev, author: e.target.value }))}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="image">Path Gambar</Label>
          <Input
            id="image"
            value={values.image}
            onChange={(e) => setValues((prev) => ({ ...prev, image: e.target.value }))}
          />
        </div>
      </div>

      {error && <p className="text-sm font-medium text-destructive">{error}</p>}

      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={isSubmitting} className="gap-2">
          {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
