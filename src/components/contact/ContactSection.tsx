import { Clock, Mail, MapPin, MessageSquareText, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/ContactForm";
import SchoolMap from "@/components/contact/Map";

const INFO_ITEMS = [
  {
    icon: MapPin,
    label: "Alamat",
    value:
      "Jl. Sedati Agung No. 1, Kec. Sedati, Kabupaten Sidoarjo, Jawa Timur 61253",
  },
  { icon: Phone, label: "Telepon", value: "(031) 891-0000" },
  { icon: Mail, label: "Email", value: "info@smpn1sedati.sch.id" },
  {
    icon: Clock,
    label: "Jam Operasional",
    value: "Senin-Jumat, 07.00-15.00 WIB",
  },
];

interface ContactSectionProps {
  showHeading?: boolean;
}

export function ContactSection({ showHeading = true }: ContactSectionProps) {
  return (
    <section id="contact" className="scroll-mt-24 bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wide text-leaf-600">
              Kontak
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
              Hubungi Kami
            </h2>
            <p className="mt-3 leading-7 text-ink-soft">
              Ada pertanyaan atau masukan? Kirimkan pesan Anda kepada kami,
              atau datang langsung ke SMP Negeri 1 Sedati.
            </p>
          </div>
        )}

        <div className={showHeading ? "mt-10" : ""}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-6">
              <SchoolMap />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {INFO_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-lg border border-border bg-white p-4 shadow-sm"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-500">
                      <item.icon className="size-4.5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-navy-900">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-fit rounded-lg border border-border bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-start gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-leaf-100 text-leaf-600">
                  <MessageSquareText className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-navy-900">
                    Kirim Pesan
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-ink-soft">
                    Isi formulir berikut untuk pertanyaan, masukan, atau
                    kebutuhan informasi sekolah.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
