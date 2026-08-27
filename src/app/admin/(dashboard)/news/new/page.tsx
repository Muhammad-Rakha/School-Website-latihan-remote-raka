"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { NewsForm, type NewsFormValues } from "../NewsForm";

export default function NewNewsPage() {
  const router = useRouter();

  async function handleSubmit(values: NewsFormValues) {
    const res = await fetch("/api/content/news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) throw new Error("Failed");
    router.push("/admin/news");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/admin/news"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-500 hover:text-sky-400"
      >
        <ArrowLeft className="size-4" />
        Kembali
      </Link>
      <h1 className="mt-3 font-display text-2xl font-semibold text-navy-900">
        Tambah Berita
      </h1>

      <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-sm">
        <NewsForm onSubmit={handleSubmit} submitLabel="Simpan Berita" />
      </div>
    </div>
  );
}
