import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Ban,
  Clock,
  Shirt,
  Users2,
} from "lucide-react";

import { PlaceholderImage } from "@/components/shared/PlaceholderImage";

export const metadata: Metadata = {
  title: "Kesiswaan — SMPN 1 Sedati",
  description: "OSIS dan tata tertib siswa SMPN 1 Sedati.",
};

const OSIS_STRUCTURE = [
  { role: "Ketua OSIS", name: "M. Rafi Ardiansyah" },
  { role: "Wakil Ketua OSIS", name: "Aulia Zahra Ramadhani" },
  { role: "Sekretaris", name: "Nabila Putri Cahyani" },
  { role: "Bendahara", name: "Fajar Nur Ihsan" },
  { role: "Koordinator Bidang Keagamaan", name: "Dzaki Ramadhan" },
  { role: "Koordinator Bidang Lingkungan", name: "Salsabila Anggraeni" },
];

const RULES = [
  {
    icon: Clock,
    title: "Kehadiran",
    items: [
      "Siswa hadir di sekolah maksimal pukul 06.50 WIB.",
      "Keterlambatan lebih dari 15 menit wajib lapor ke guru piket.",
      "Izin tidak masuk sekolah disertai surat dari orang tua/wali.",
    ],
  },
  {
    icon: Shirt,
    title: "Seragam",
    items: [
      "Mengenakan seragam sesuai jadwal yang ditetapkan sekolah.",
      "Seragam rapi, bersih, dan atribut lengkap.",
      "Sepatu hitam untuk hari Senin–Kamis, sepatu bebas rapi hari Jumat–Sabtu.",
    ],
  },
  {
    icon: BadgeCheck,
    title: "Perilaku",
    items: [
      "Menjunjung tinggi sopan santun kepada guru, staf, dan sesama siswa.",
      "Menjaga kebersihan dan kelestarian lingkungan sekolah.",
      "Aktif berpartisipasi dalam kegiatan sekolah.",
    ],
  },
  {
    icon: Ban,
    title: "Larangan",
    items: [
      "Membawa rokok, minuman keras, atau barang terlarang lainnya.",
      "Membawa dan menggunakan gawai saat jam pelajaran tanpa izin guru.",
      "Melakukan tindakan perundungan dalam bentuk apa pun.",
    ],
  },
];

export default function KesiswaanPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
            Kesiswaan
          </span>
          <h1 className="mt-2 font-display text-4xl font-semibold text-navy-900">
            OSIS & Tata Tertib
          </h1>
          <p className="mt-3 text-ink-soft">
            Organisasi siswa dan aturan sekolah yang membentuk kedisiplinan
            serta kepemimpinan siswa SMPN 1 Sedati.
          </p>
        </div>

        <Link
          href="/#extracurricular"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-500 hover:text-sky-400"
        >
          Lihat daftar ekstrakurikuler
          <ArrowRight className="size-3.5" />
        </Link>

        {/* OSIS */}
        <div id="osis" className="mt-12 scroll-mt-24">
          <div className="flex items-center gap-2">
            <Users2 className="size-5 text-leaf-600" />
            <h2 className="font-display text-xl font-semibold text-navy-900">
              Struktur OSIS
            </h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OSIS_STRUCTURE.map((member) => (
              <div
                key={member.role}
                className="flex items-center gap-4 rounded-2xl border border-border bg-white p-4 shadow-sm"
              >
                <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full">
                  <PlaceholderImage tone="amber" icon={Users2} />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-navy-900">
                    {member.name}
                  </p>
                  <p className="text-xs text-ink-soft">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tata Tertib */}
        <div id="rules" className="mt-14 scroll-mt-24">
          <div className="flex items-center gap-2">
            <BadgeCheck className="size-5 text-leaf-600" />
            <h2 className="font-display text-xl font-semibold text-navy-900">
              Tata Tertib Siswa
            </h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {RULES.map((rule) => (
              <div
                key={rule.title}
                className="rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="flex size-9 items-center justify-center rounded-full bg-leaf-100 text-leaf-600">
                    <rule.icon className="size-4.5" />
                  </span>
                  <p className="font-display text-sm font-semibold text-navy-900">
                    {rule.title}
                  </p>
                </div>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {rule.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-ink-soft">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-leaf-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}