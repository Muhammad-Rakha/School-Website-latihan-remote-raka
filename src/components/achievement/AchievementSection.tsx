import { Award, Calendar, Medal, Star, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { Badge } from "@/components/ui/badge";
import { readCollection } from "@/lib/database";
import { achievements as seedAchievements } from "@/data/achievements";
import { formatDate } from "@/lib/utils";
import type { Achievement } from "@/data/types";

const LEVEL_ICON: Record<Achievement["level"], LucideIcon> = {
  Nasional: Award,
  Provinsi: Medal,
  Kabupaten: Trophy,
  Kecamatan: Star,
  Sekolah: Star,
};

const TONES = ["navy", "leaf", "amber", "sky"] as const;

export async function AchievementSection() {
  const achievements = await readCollection("achievements", seedAchievements);
  return (
    <section id="achievements" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
            Prestasi
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            Prestasi Terbaru
          </h2>
          <p className="mt-3 text-ink-soft">
            Kebanggaan dari siswa-siswi SMPN 1 Sedati di berbagai bidang dan
            tingkat kompetisi.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-6">
          {achievements.map((achievement, index) => {
            const Icon = LEVEL_ICON[achievement.level];
            const tone = TONES[index % TONES.length];

            return (
              <article
                key={achievement.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md sm:flex-row"
              >
                <div className="h-48 w-full shrink-0 sm:h-auto sm:w-64">
                  <PlaceholderImage tone={tone} icon={Icon} />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-2 p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="leaf">{achievement.category}</Badge>
                    <Badge variant="outline">{achievement.level}</Badge>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy-900">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-ink-soft">{achievement.description}</p>
                  <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                    <Calendar className="size-3.5" />
                    {formatDate(achievement.date)}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}