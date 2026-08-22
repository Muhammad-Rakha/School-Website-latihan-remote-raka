export type NewsCategory =
  | "Academic"
  | "Achievement"
  | "Activity"
  | "Announcement"
  | "Extracurricular"
  | "Environment";

export interface Poster {
  id: number;
  title: string;
  image: string;
  alt: string;
  caption?: string;
}

export interface NewsItem {
  id: number;
  title: string;
  category: NewsCategory;
  date: string; // ISO date string
  image: string;
  excerpt: string;
  content?: string;
  slug: string;
  author?: string;
}

export interface Announcement {
  id: number;
  title: string;
  date: string;
  image: string;
  description: string;
  href: string;
}

export interface Achievement {
  id: number;
  title: string;
  date: string;
  category: string;
  description: string;
  image: string;
  level: "Sekolah" | "Kecamatan" | "Kabupaten" | "Provinsi" | "Nasional";
}

export interface Extracurricular {
  id: number;
  name: string;
  icon: string; // lucide-react icon name
  description: string;
  schedule: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: "Fasilitas" | "Kegiatan" | "Lingkungan" | "Prestasi" | "Siswa";
}

export interface StaffMember {
  id: number;
  name: string;
  role: string;
  category: "Pimpinan" | "Guru" | "Staf";
  subject?: string;
}

export interface Facility {
  id: number;
  name: string;
  description: string;
  icon: string; // lucide-react icon name
}