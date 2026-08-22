import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, User } from "lucide-react";

import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { Badge } from "@/components/ui/badge";
import { news } from "@/data/news";
import { formatDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) return { title: "Berita — SMPN 1 Sedati" };
  return {
    title: `${item.title} — SMPN 1 Sedati`,
    description: item.excerpt,
  };
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);

  if (!item) {
    notFound();
  }

  const related = news.filter((n) => n.category === item.category && n.id !== item.id).slice(0, 3);

  return (
    <article className="pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-500 hover:text-sky-400"
        >
          <ArrowLeft className="size-4" />
          Kembali ke Berita
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Badge variant="secondary">{item.category}</Badge>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
            <Calendar className="size-3.5" />
            {formatDate(item.date)}
          </span>
          {item.author && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
              <User className="size-3.5" />
              {item.author}
            </span>
          )}
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
          {item.title}
        </h1>

        <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl">
          <PlaceholderImage tone="navy" />
        </div>

        <div className="mt-8 max-w-none text-base leading-relaxed text-ink-soft">
          <p>{item.content ?? item.excerpt}</p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mx-auto mt-16 max-w-3xl border-t border-border px-4 pt-10 sm:px-6 lg:px-8">
          <h2 className="font-display text-lg font-semibold text-navy-900">
            Berita Terkait
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {related.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/news/${r.slug}`}
                  className="text-sm font-medium text-sky-500 hover:text-sky-400"
                >
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}