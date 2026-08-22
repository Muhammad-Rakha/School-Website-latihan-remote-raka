import {
  Compass,
  Flag,
  HeartPulse,
  CircleDot,
  Trophy,
  Volleyball,
  Music,
  Languages,
  type LucideIcon,
} from "lucide-react";

import { readCollection } from "@/lib/database";
import { extracurriculars as seedExtracurriculars } from "@/data/extracurriculars ";

const ICON_MAP: Record<string, LucideIcon> = {
  Compass,
  Flag,
  HeartPulse,
  CircleDot,
  Trophy,
  Volleyball,
  Music,
  Languages,
};

export async function ExtracurricularSection() {
  const extracurriculars = await readCollection("extracurriculars", seedExtracurriculars);
  return (
    <section
      id="extracurricular"
      className="scroll-mt-24 bg-gradient-to-b from-navy-950 to-navy-800 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-amber-500">
            Kesiswaan
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
            Ekstrakurikuler
          </h2>
          <p className="mt-3 text-sky-100/80">
            Wadah pengembangan minat dan bakat siswa di luar jam pelajaran
            akademik.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {extracurriculars.map((ex) => {
            const Icon = ICON_MAP[ex.icon] ?? Compass;
            return (
              <div
                key={ex.id}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-colors hover:bg-white/10"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-400 transition-transform group-hover:scale-110">
                  <Icon className="size-6" />
                </span>
                <p className="font-display text-sm font-semibold text-white">
                  {ex.name}
                </p>
                <p className="text-xs leading-relaxed text-sky-100/70">
                  {ex.description}
                </p>
                <p className="text-[11px] font-medium text-leaf-100/80">
                  {ex.schedule}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}