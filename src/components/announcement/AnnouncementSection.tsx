import Link from "next/link";
import { ArrowRight, Calendar, GraduationCap, Play, Quote } from "lucide-react";

import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { Button } from "@/components/ui/button";
import { readCollection } from "@/lib/database";
import { announcements as seedAnnouncements } from "@/data/announcements";
import { formatDate } from "@/lib/utils";

export async function AnnouncementSection() {
  const announcements = await readCollection("announcements", seedAnnouncements);
  return (
    <section className="bg-sky-100/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          {/* Announcements */}
          <div className="lg:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
              Info Terbaru
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900">
              Pengumuman
            </h2>

            <div className="mt-8 flex flex-col gap-5">
              {announcements.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center"
                >
                  <div className="h-32 w-full shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-32">
                    <PlaceholderImage tone="sky" icon={Calendar} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                      <Calendar className="size-3.5" />
                      {formatDate(item.date)}
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-ink-soft">
                      {item.description}
                    </p>
                    <Link
                      href={item.href}
                      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-sky-500 hover:text-sky-400"
                    >
                      Baca Selengkapnya
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Principal's Message */}
          <div id="principal" className="scroll-mt-24">
            <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
              Sambutan
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900">
              Kepala Sekolah
            </h2>

            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl">
                <PlaceholderImage tone="leaf" icon={Play} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-12 items-center justify-center rounded-full bg-white/90 shadow-lg">
                    <Play className="size-5 fill-navy-900 text-navy-900" />
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full">
                  <PlaceholderImage tone="amber" icon={GraduationCap} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-navy-900">
                    Dr. H. Ahmad Fauzi, M.Pd.
                  </p>
                  <p className="text-xs text-ink-soft">Kepala SMPN 1 Sedati</p>
                </div>
              </div>

              <div className="relative rounded-xl bg-sky-100/60 p-4 text-sm leading-relaxed text-ink-soft">
                <Quote className="absolute -top-2 -left-2 size-6 text-sky-400/70" />
                Selamat datang di SMPN 1 Sedati. Kami berkomitmen menghadirkan
                lingkungan belajar yang nyaman, inspiratif, dan berwawasan
                lingkungan bagi seluruh peserta didik. Mari bersama membangun
                generasi yang unggul, berkarakter, dan mencintai alam.
              </div>

              <Button variant="outline-navy" size="sm" className="w-fit">
                Baca Selengkapnya
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}