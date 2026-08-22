import Link from "next/link";
import { Newspaper } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { news } from "@/data/news";

export default function NewsPage({
  searchParams,
}: {
  searchParams?: { search?: string };
}) {
  const query = searchParams?.search?.trim().toLowerCase() ?? "";
  const filteredNews = query
    ? news.filter((item) =>
        [item.title, item.category, item.excerpt, item.author]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(query))
      )
    : news;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <Badge variant="leaf">Berita Sekolah</Badge>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-navy-950">
          Kabar terbaru SMPN 1 Sedati
        </h1>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Informasi akademik, kegiatan, prestasi, dan pengumuman untuk warga
          sekolah.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredNews.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-lg border border-border bg-white shadow-sm"
          >
            <div className="aspect-[16/10]">
              <PlaceholderImage tone="sky" icon={Newspaper} label={item.category} />
            </div>
            <div className="flex min-h-64 flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <Badge variant="secondary">{item.category}</Badge>
                <time className="text-xs font-medium text-muted-foreground">
                  {new Intl.DateTimeFormat("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(new Date(item.date))}
                </time>
              </div>
              <h2 className="mt-4 text-xl font-semibold leading-snug text-navy-950">
                {item.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                {item.excerpt}
              </p>
              <Button asChild variant="outline-navy" size="sm" className="mt-5 w-fit">
                <Link href={`/news/${item.slug}`}>Baca selengkapnya</Link>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
