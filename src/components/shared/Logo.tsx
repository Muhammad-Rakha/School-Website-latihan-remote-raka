import Link from "next/link";
import { Leaf } from "lucide-react";

import { cn } from "@/lib/utils";

type LogoProps = {
  theme?: "onLight" | "onDark";
  className?: string;
};

export function Logo({ theme = "onLight", className }: LogoProps) {
  const isDark = theme === "onDark";

  return (
    <Link href="/" className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "flex size-11 items-center justify-center rounded-full border shadow-sm",
          isDark
            ? "border-white/20 bg-white/10 text-leaf-100"
            : "border-leaf-500/20 bg-leaf-100 text-leaf-600"
        )}
      >
        <Leaf className="size-6" />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-display text-lg font-bold tracking-tight",
            isDark ? "text-white" : "text-navy-950"
          )}
        >
          SMPN 1 Sedati
        </span>
        <span
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.2em]",
            isDark ? "text-sky-100/70" : "text-navy-700"
          )}
        >
          Sekolah Hijau
        </span>
      </span>
    </Link>
  );
}
