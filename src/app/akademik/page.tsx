import type { Metadata } from "next";
import {
  BookMarked,
  CalendarDays,
  Leaf,
  Lightbulb,
  Sparkles,
  Sunrise,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Akademik — SMPN 1 Sedati",
  description: "Kurikulum, jadwal pelajaran, dan program sekolah SMPN 1 Sedati.",
};

const SUBJECTS = [
  "Pendidikan Agama",
  "Pendidikan Pancasila",
  "Bahasa Indonesia",
  "Matematika",
  "IPA",
  "IPS",
  "Bahasa Inggris",
  "Informatika",
  "Seni Budaya",
  "PJOK",
  "Prakarya",
  "Bahasa Daerah",
];

const SCHEDULE = [
  { day: "Senin", time: "07.00 – 07.30", activity: "Upacara Bendera" },
  { day: "Senin – Kamis", time: "07.30 – 12.30", activity: "Kegiatan Belajar Mengajar" },
  { day: "Jumat", time: "06.30 – 07.00", activity: "Literasi & Jumat Berkah" },
  { day: "Jumat", time: "07.00 – 11.00", activity: "Kegiatan Belajar Mengajar" },
  { day: "Sabtu", time: "07.00 – 10.00", activity: "Ekstrakurikuler Pilihan" },
];

const PROGRAMS = [
  {
    icon: Sunrise,
    name: "Literasi Pagi",
    description: "15 menit membaca sebelum pelajaran dimulai setiap hari.",
  },
  {
    icon: Leaf,
    name: "Adiwiyata Class Action",
    description: "Proyek lingkungan mingguan terintegrasi dengan mata pelajaran.",
  },
  {
    icon: Sparkles,
    name: "Kelas Unggulan",
    description: "Program pengayaan bagi siswa berprestasi akademik tinggi.",
  },
  {
    icon: Users,
    name: "Bimbingan Konseling",
    description: "Pendampingan akademik, sosial, dan karier bagi seluruh siswa.",
  },
];

export default function AkademikPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
            Akademik
          </span>
          <h1 className="mt-2 font-display text-4xl font-semibold text-navy-900">
            Kurikulum & Program Belajar
          </h1>
          <p className="mt-3 text-ink-soft">
            SMPN 1 Sedati menerapkan Kurikulum Merdeka dengan pendekatan
            pembelajaran yang aktif, kontekstual, dan berwawasan lingkungan.
          </p>
        </div>

        {/* Kurikulum */}
        <div id="curriculum" className="mt-12 scroll-mt-24">
          <div className="flex items-center gap-2">
            <BookMarked className="size-5 text-leaf-600" />
            <h2 className="font-display text-xl font-semibold text-navy-900">
              Mata Pelajaran
            </h2>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {SUBJECTS.map((subject) => (
              <span
                key={subject}
                className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-ink-soft"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>

        {/* Jadwal */}
        <div id="schedule" className="mt-14 scroll-mt-24">
          <div className="flex items-center gap-2">
            <CalendarDays className="size-5 text-leaf-600" />
            <h2 className="font-display text-xl font-semibold text-navy-900">
              Jadwal Umum Harian
            </h2>
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-sky-100/60 text-navy-900">
                <tr>
                  <th className="px-5 py-3 font-semibold">Hari</th>
                  <th className="px-5 py-3 font-semibold">Waktu</th>
                  <th className="px-5 py-3 font-semibold">Kegiatan</th>
                </tr>
              </thead>
              <tbody>
                {SCHEDULE.map((row, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="px-5 py-3 text-ink-soft">{row.day}</td>
                    <td className="px-5 py-3 font-mono text-xs text-ink-soft">{row.time}</td>
                    <td className="px-5 py-3 text-navy-900">{row.activity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            Jadwal lengkap per kelas dapat diperoleh di bagian Tata Usaha
            sekolah.
          </p>
        </div>

        {/* Program Sekolah */}
        <div id="programs" className="mt-14 scroll-mt-24">
          <div className="flex items-center gap-2">
            <Lightbulb className="size-5 text-leaf-600" />
            <h2 className="font-display text-xl font-semibold text-navy-900">
              Program Sekolah
            </h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.map((program) => (
              <div
                key={program.name}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-leaf-100 text-leaf-600">
                  <program.icon className="size-5" />
                </span>
                <p className="font-display text-sm font-semibold text-navy-900">
                  {program.name}
                </p>
                <p className="text-xs leading-relaxed text-ink-soft">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}