import type { Facility } from "./types";

export const facilities: Facility[] = [
  {
    id: 1,
    name: "Perpustakaan",
    description: "Ruang baca dengan koleksi buku pelajaran, literasi umum, dan referensi siswa.",
    icon: "BookOpen",
  },
  {
    id: 2,
    name: "Laboratorium IPA",
    description: "Fasilitas praktikum untuk mendukung pembelajaran sains yang aman dan terarah.",
    icon: "FlaskConical",
  },
  {
    id: 3,
    name: "Laboratorium Komputer",
    description: "Perangkat komputer untuk pembelajaran informatika dan penguatan literasi digital.",
    icon: "Monitor",
  },
  {
    id: 4,
    name: "UKS",
    description: "Ruang kesehatan sekolah untuk pertolongan pertama dan pembinaan hidup sehat.",
    icon: "HeartPulse",
  },
  {
    id: 5,
    name: "Mushola",
    description: "Tempat ibadah dan pembinaan karakter religius warga sekolah.",
    icon: "Building",
  },
  {
    id: 6,
    name: "Kantin Sehat",
    description: "Area makan siswa dengan pilihan jajanan yang bersih dan tertata.",
    icon: "UtensilsCrossed",
  },
  {
    id: 7,
    name: "Lapangan Olahraga",
    description: "Ruang kegiatan olahraga, upacara, dan aktivitas siswa di luar kelas.",
    icon: "Dumbbell",
  },
  {
    id: 8,
    name: "Ruang Seni",
    description: "Ruang praktik untuk kegiatan seni budaya dan pengembangan kreativitas siswa.",
    icon: "Palette",
  },
];
