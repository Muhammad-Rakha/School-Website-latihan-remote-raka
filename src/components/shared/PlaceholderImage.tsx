import type { LucideIcon } from "lucide-react";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const TONES = {
  navy: "from-navy-900 via-navy-800 to-navy-700",
  sky: "from-sky-500 via-sky-400 to-navy-700",
  leaf: "from-leaf-600 via-leaf-500 to-navy-800",
  amber: "from-amber-600 via-amber-500 to-navy-800",
} as const;

interface PlaceholderImageProps {
  tone?: keyof typeof TONES;
  icon?: LucideIcon;
  label?: string;
  className?: string;
}

/**
 * Branded stand-in for a real photograph. Renders a gradient + subtle dot
 * texture + icon so the layout reads as intentional rather than broken.
 * Swap for <Image src="/images/..." /> once real school photos are added.
 */
export function PlaceholderImage({
  tone = "navy",
  icon: Icon = ImageIcon,
  label,
  className,
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br",
        TONES[tone],
        className
      )}
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)",
        backgroundSize: "18px 18px",
      }}
    >
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-90",
          TONES[tone]
        )}
      />
      <div className="relative flex flex-col items-center gap-2 px-4 text-center">
        <Icon className="size-9 text-white/60" strokeWidth={1.5} />
        {label && (
          <span className="text-[11px] font-medium uppercase tracking-wide text-white/50">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}