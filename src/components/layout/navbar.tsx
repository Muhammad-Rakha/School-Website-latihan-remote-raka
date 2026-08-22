"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Image as ImageIcon, Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/Logo";
import { usePosterModal } from "@/components/shared/PosterModalContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type NavChild = { label: string; href: string };
type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Tentang",
    children: [
      { label: "Sejarah", href: "/#about" },
      { label: "Visi & Misi", href: "/#about" },
      { label: "Sambutan Kepala Sekolah", href: "/#principal" },
    ],
  },
  {
    label: "Profil",
    children: [
      { label: "Guru & Staf", href: "/profil#staff" },
      { label: "Fasilitas", href: "/profil#facilities" },
      { label: "Prestasi", href: "/#achievements" },
    ],
  },
  {
    label: "Akademik",
    children: [
      { label: "Kurikulum", href: "/akademik#curriculum" },
      { label: "Jadwal Pelajaran", href: "/akademik#schedule" },
      { label: "Program Sekolah", href: "/akademik#programs" },
    ],
  },
  {
    label: "Kesiswaan",
    children: [
      { label: "Ekstrakurikuler", href: "/#extracurricular" },
      { label: "OSIS", href: "/kesiswaan#osis" },
      { label: "Tata Tertib", href: "/kesiswaan#rules" },
    ],
  },
  { label: "Berita", href: "/news" },
  { label: "Galeri", href: "/gallery" },
  { label: "Kontak", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { open: openPoster } = usePosterModal();

  const isHome = pathname === "/";
  const solid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solid
          ? "bg-white/95 shadow-sm backdrop-blur-sm border-b border-border"
          : "bg-gradient-to-b from-navy-950/60 to-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo theme={solid ? "onLight" : "onDark"} />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger asChild>
                  <button
                    className={cn(
                      "group relative flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors outline-none",
                      solid
                        ? "text-navy-900 hover:bg-sky-100"
                        : "text-white hover:bg-white/10"
                    )}
                  >
                    {item.label}
                    <ChevronDown className="size-3.5 opacity-70 transition-transform group-data-[state=open]:rotate-180" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {item.children.map((child) => (
                    <DropdownMenuItem key={child.label} asChild>
                      <Link href={child.href}>{child.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                  solid
                    ? "text-navy-900 hover:bg-sky-100"
                    : "text-white hover:bg-white/10",
                  pathname === item.href && "text-accent"
                )}
              >
                {item.label}
                {pathname === item.href && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-accent" />
                )}
              </Link>
            )
          )}

          <Button
            variant="accent"
            size="sm"
            className="ml-2 gap-1.5"
            onClick={openPoster}
          >
            <ImageIcon className="size-4" />
            Poster
          </Button>
        </nav>

        {/* Mobile trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            variant="accent"
            size="sm"
            className="gap-1.5"
            onClick={openPoster}
          >
            <ImageIcon className="size-4" />
            <span className="hidden sm:inline">Poster</span>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <button
                aria-label="Buka menu navigasi"
                className={cn(
                  "flex size-10 items-center justify-center rounded-full transition-colors",
                  solid
                    ? "text-navy-900 hover:bg-sky-100"
                    : "text-white hover:bg-white/10"
                )}
              >
                <Menu className="size-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <MobileNav onNavigate={() => {}} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 pb-8">
      {NAV_ITEMS.map((item) =>
        item.children ? (
          <div key={item.label} className="border-b border-white/10">
            <button
              onClick={() =>
                setOpenGroup(openGroup === item.label ? null : item.label)
              }
              className="flex w-full items-center justify-between py-3.5 text-left text-base font-semibold text-white"
            >
              {item.label}
              <ChevronDown
                className={cn(
                  "size-4 text-white/60 transition-transform",
                  openGroup === item.label && "rotate-180"
                )}
              />
            </button>
            {openGroup === item.label && (
              <div className="flex flex-col gap-0.5 pb-3 pl-3">
                {item.children.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    onClick={onNavigate}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-sky-100/85 hover:bg-white/10 hover:text-white"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Link
            key={item.label}
            href={item.href!}
            onClick={onNavigate}
            className="border-b border-white/10 py-3.5 text-base font-semibold text-white"
          >
            {item.label}
          </Link>
        )
      )}
    </nav>
  );
}