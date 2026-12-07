import type { Metadata } from "next";
import { WhatsAppIcon } from "@/components/icons";
import WhatsAppNumber from "@/components/WhatsAppNumber";
import { siteConfig } from "@/config/site";
import { generalMessage, waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi CV Mulyapartama untuk pesan sparepart traktor dan harvester Yanmar di Jawa Timur. WhatsApp, alamat, jam operasional, dan peta lokasi.",
  alternates: { canonical: "/kontak" },
};

export default function KontakPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-gray-900">Kontak</h1>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">WhatsApp</h2>
            <WhatsAppNumber className="mt-1 text-xl text-gray-900" iconClassName="h-6 w-6" />
            <a
              href={waLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-14 items-center gap-2 rounded-xl bg-wa-dark px-6 text-lg font-bold text-white hover:brightness-95"
            >
              <WhatsAppIcon /> Chat WhatsApp
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Alamat</h2>
            <p className="mt-1 text-lg text-gray-900">{siteConfig.alamat}</p>
            <a href={siteConfig.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold text-brand hover:underline">
              Buka di Google Maps →
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Jam operasional</h2>
            <dl className="mt-2 space-y-1 text-lg">
              {siteConfig.jamOperasional.map((j) => (
                <div key={j.hari} className="flex justify-between gap-4 border-b border-gray-100 py-2">
                  <dt className="text-gray-600">{j.hari}</dt>
                  <dd className="text-right font-semibold text-gray-900">{j.jam}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <iframe
          title="Peta lokasi CV Mulyapartama"
          src={siteConfig.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-2xl border border-gray-200 md:h-full md:min-h-96"
        />
      </div>
    </div>
  );
}
