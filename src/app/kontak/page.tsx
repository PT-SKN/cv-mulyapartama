import type { Metadata } from "next";
import { WhatsAppIcon } from "@/components/icons";
import MarketplaceLinks from "@/components/MarketplaceLinks";
import { siteConfig } from "@/config/site";
import { salam, waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Lokasi toko & kontak",
  description: "CV Mulya Partama, Jl. Kedungdoro 161, Surabaya. WhatsApp 0813-3002-3303.",
  alternates: { canonical: "/kontak" },
};

export default function KontakPage() {
  return (
    <div className="w sec">
      <h1 style={{ fontSize: "clamp(36px,5vw,64px)", marginBottom: 24 }}>Lokasi toko</h1>
      <div className="det" style={{ paddingTop: 0 }}>
        <iframe
          title="Peta lokasi CV Mulya Partama"
          src={siteConfig.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ width: "100%", aspectRatio: "4 / 3", border: 0, filter: "grayscale(1) invert(.9)" }}
        />
        <div>
          <dl style={{ margin: 0 }}>
            <div>
              <dt>Alamat</dt>
              <dd>{siteConfig.alamat}</dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>{siteConfig.whatsappTampil}</dd>
            </div>
          </dl>
          <div className="act" style={{ marginTop: 24 }}>
            <a className="btn yel" target="_blank" rel="noopener noreferrer" href={waLink(`${salam}, saya mau tanya part.`)}>
              <WhatsAppIcon /> Chat WhatsApp
            </a>
            <a className="btn wht" target="_blank" rel="noopener noreferrer" href={siteConfig.mapsLink}>
              Buka peta
            </a>
          </div>
          <MarketplaceLinks className="act mk" />
          <p className="note" style={{ marginTop: 16 }}>Bawa part lamanya ke toko supaya ukurannya bisa langsung dicocokkan.</p>
        </div>
      </div>
    </div>
  );
}
