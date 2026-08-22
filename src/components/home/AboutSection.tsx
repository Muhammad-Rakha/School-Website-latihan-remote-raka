"use client";

import { Building2, CheckCircle2, History as HistoryIcon, Target } from "lucide-react";

import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const MISSIONS = [
  "Menanamkan nilai keimanan dan ketakwaan dalam setiap aspek pembelajaran.",
  "Meningkatkan mutu akademik melalui pembelajaran yang inovatif dan menyenangkan.",
  "Membentuk karakter siswa yang disiplin, jujur, dan bertanggung jawab.",
  "Menumbuhkan kesadaran dan kepedulian terhadap kelestarian lingkungan hidup.",
  "Mengembangkan potensi non-akademik siswa melalui kegiatan ekstrakurikuler.",
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Visual */}
          <div className="relative">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-lg">
              <PlaceholderImage tone="navy" icon={Building2} />
            </div>
            <div className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-2xl border border-border bg-white px-5 py-4 shadow-lg sm:-right-8">
              <span className="font-display text-2xl font-bold text-navy-900">
                1983
              </span>
              <span className="max-w-[7rem] text-xs leading-tight text-ink-soft">
                Tahun berdirinya SMPN 1 Sedati
              </span>
            </div>
            <div className="absolute -top-6 -left-4 hidden items-center gap-3 rounded-2xl border border-border bg-white px-5 py-4 shadow-lg sm:flex sm:-left-8">
              <span className="font-display text-2xl font-bold text-leaf-600">
                800+
              </span>
              <span className="max-w-[7rem] text-xs leading-tight text-ink-soft">
                Siswa aktif belajar
              </span>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
              Tentang Kami
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
              Mengenal SMPN 1 Sedati
            </h2>
            <p className="mt-4 text-ink-soft">
              Sekolah menengah pertama negeri yang tumbuh bersama masyarakat
              Sedati, membentuk generasi unggul yang berkarakter dan peduli
              lingkungan.
            </p>

            <Tabs defaultValue="history" className="mt-8">
              <TabsList>
                <TabsTrigger value="history" className="gap-1.5">
                  <HistoryIcon className="size-4" />
                  Sejarah
                </TabsTrigger>
                <TabsTrigger value="vision" className="gap-1.5">
                  <Target className="size-4" />
                  Visi & Misi
                </TabsTrigger>
              </TabsList>

              <TabsContent value="history" className="mt-5 text-sm leading-relaxed text-ink-soft">
                <p>
                  SMPN 1 Sedati didirikan pada tahun 1983 sebagai salah satu
                  sekolah menengah pertama negeri pertama di wilayah Sedati,
                  Kabupaten Sidoarjo. Sejak awal berdiri, sekolah ini
                  berkomitmen mencetak generasi yang cerdas, berakhlak mulia,
                  dan peduli terhadap lingkungan sekitar.
                </p>
                <p className="mt-3">
                  Selama lebih dari empat dekade, SMPN 1 Sedati terus
                  bertransformasi mengikuti perkembangan zaman tanpa
                  kehilangan jati diri sebagai sekolah yang menjunjung tinggi
                  nilai kekeluargaan dan gotong royong — hingga kini menjadi
                  salah satu rujukan pendidikan terbaik di Kabupaten
                  Sidoarjo.
                </p>
              </TabsContent>

              <TabsContent value="vision" className="mt-5">
                <div className="rounded-xl border border-leaf-100 bg-leaf-100/40 p-4">
                  <p className="text-sm font-semibold text-navy-900">Visi</p>
                  <p className="mt-1 text-sm text-ink-soft">
                    Terwujudnya insan yang beriman, bertakwa, unggul dalam
                    prestasi, berkarakter, dan berwawasan lingkungan.
                  </p>
                </div>
                <p className="mt-4 text-sm font-semibold text-navy-900">Misi</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {MISSIONS.map((mission) => (
                    <li key={mission} className="flex items-start gap-2 text-sm text-ink-soft">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-leaf-600" />
                      {mission}
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}
