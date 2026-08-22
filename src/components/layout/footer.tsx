import Link from "next/link";
import { MapPin, Mail, Phone, Clock, Leaf } from "lucide-react";

import { Logo } from "@/components/shared/Logo";
import { Separator } from "@/components/ui/separator";

const QUICK_LINKS = [
  { label: "Tentang Kami", href: "/#about" },
  { label: "Berita", href: "/news" },
  { label: "Galeri", href: "/gallery" },
  { label: "Kontak", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-sky-100/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <Logo theme="onDark" />
            <p className="text-sm leading-relaxed">
              SMPN 1 Sedati adalah sekolah menengah pertama negeri di
              Sidoarjo yang berkomitmen membentuk siswa unggul, berkarakter,
              dan peduli lingkungan sebagai Sekolah Adiwiyata Mandiri.
            </p>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-leaf-500/15 px-3 py-1 text-xs font-semibold text-leaf-100">
              <Leaf className="size-3.5" />
              Sekolah Adiwiyata Mandiri
            </span>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Tautan Cepat
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Hubungi Kami
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sky-400" />
                <span>
                  Jl. Sedati Agung No. 1, Kec. Sedati, Kabupaten Sidoarjo,
                  Jawa Timur 61253
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-sky-400" />
                <span>(031) 891-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-sky-400" />
                <span>info@smpn1sedati.sch.id</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-sky-400" />
                <span>Senin–Jumat, 07.00–15.00 WIB</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-sky-100/60 sm:flex-row">
          <p>© {year} SMPN 1 Sedati. Seluruh hak cipta dilindungi.</p>
          <p>Dibangun dengan bangga untuk pendidikan yang hijau dan unggul.</p>
        </div>
      </div>
    </footer>
  );
}
