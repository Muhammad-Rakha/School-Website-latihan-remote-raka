import { ExternalLink } from "lucide-react";

const MAP_QUERY = "-7.385916,112.765468";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export default function SchoolMap() {
  const mapUrl = `https://www.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`;

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
      <iframe
        title="Peta SMP Negeri 1 Sedati"
        src={mapUrl}
        className="h-[360px] w-full border-0 sm:h-[440px] lg:h-[520px]"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="flex flex-col gap-3 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <p className="font-display text-base font-semibold text-navy-900">
            SMP Negeri 1 Sedati
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            Jl. Sedati Agung No. 1, Sidoarjo, Jawa Timur
          </p>
        </div>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          Buka Maps
          <ExternalLink className="size-4" />
        </a>
      </div>
    </div>
  );
}
