import { ContactSection } from "@/components/contact/ContactSection";
import { Badge } from "@/components/ui/badge";

export default function ContactPage() {
  return (
    <>
      <section className="bg-sky-100/40 pt-32 pb-12 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <Badge variant="secondary">Hubungi Kami</Badge>
              <span className="text-sm font-medium text-ink-soft">
                SMP Negeri 1 Sedati
              </span>
            </div>
            <h1 className="font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
              Kontak Kami
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft">
              Temukan lokasi sekolah, jam layanan, dan formulir pesan untuk
              menghubungi tim SMP Negeri 1 Sedati.
            </p>
          </div>
        </div>
      </section>

      <div className="canopy-divider" />
      <ContactSection showHeading={false} />
    </>
  );
}
