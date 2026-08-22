"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  Compass,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Newspaper,
  Images,
  ExternalLink,
} from "lucide-react";

import { Logo } from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/poster", label: "Poster", icon: ImageIcon },
  { href: "/admin/news", label: "Berita", icon: Newspaper },
  { href: "/admin/announcements", label: "Pengumuman", icon: Megaphone },
  { href: "/admin/achievements", label: "Prestasi", icon: Award },
  { href: "/admin/extracurriculars", label: "Ekstrakurikuler", icon: Compass },
  { href: "/admin/gallery", label: "Galeri", icon: Images },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-950">
      <div className="flex h-16 items-center gap-6 px-4 sm:px-6">
        <Logo theme="onDark" className="shrink-0" />

        <nav className="flex flex-1 items-center gap-1 overflow-x-auto">
          {LINKS.map((link) => {
            const active =
              link.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                  active
                    ? "bg-white/10 text-white"
                    : "text-sky-100/70 hover:bg-white/5 hover:text-white"
                )}
              >
                <link.icon className="size-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-sky-100/70 transition-colors hover:bg-white/5 hover:text-white sm:flex"
          >
            <ExternalLink className="size-4" />
            Lihat Situs
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-full bg-white/5 px-3.5 py-2 text-sm font-semibold text-sky-100/70 transition-colors hover:bg-destructive/20 hover:text-destructive"
          >
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
