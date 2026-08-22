import type { Metadata } from "next";
import {
  BookOpen,
  Building,
  Dumbbell,
  FlaskConical,
  HeartPulse,
  Monitor,
  Palette,
  UtensilsCrossed,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { staff } from "@/data/staff";
import { facilities } from "@/data/facility";

export const metadata: Metadata = {
  title: "Profil — SMPN 1 Sedati",
  description: "Guru, staf, dan fasilitas SMPN 1 Sedati.",
};

const FACILITY_ICON: Record<string, LucideIcon> = {
  BookOpen,
  FlaskConical,
  Monitor,
  HeartPulse,
  Building,
  UtensilsCrossed,
  Dumbbell,
  Palette,
};

export default function ProfilPage() {
  return (
    <div className="pt-32 pb-24">
      <div id="staff" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
            Profil
          </span>
          <h1 className="mt-2 font-display text-4xl font-semibold text-navy-900">
            Guru & Staf
          </h1>
          <p className="mt-3 text-ink-soft">
            Tenaga pendidik dan kependidikan yang berdedikasi membimbing
            siswa SMPN 1 Sedati.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {staff.map((member) => (
            <div
              key={member.id}
              className="flex items-center gap-4 rounded-2xl border border-border bg-white p-4 shadow-sm"
            >
              <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full">
                <PlaceholderImage tone="sky" icon={UserRound} />
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-navy-900">
                  {member.name}
                </p>
                <p className="text-xs text-ink-soft">{member.role}</p>
                {member.subject && (
                  <p className="text-xs font-medium text-sky-500">{member.subject}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div id="facilities" className="mx-auto mt-20 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
            Profil
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900">
            Fasilitas Sekolah
          </h2>
          <p className="mt-3 text-ink-soft">
            Sarana dan prasarana yang mendukung kegiatan belajar-mengajar.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((facility) => {
            const Icon = FACILITY_ICON[facility.icon] ?? Building;
            return (
              <div
                key={facility.id}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-leaf-100 text-leaf-600">
                  <Icon className="size-5" />
                </span>
                <p className="font-display text-sm font-semibold text-navy-900">
                  {facility.name}
                </p>
                <p className="text-xs leading-relaxed text-ink-soft">
                  {facility.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
