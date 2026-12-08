import Link from "next/link";
import { siteConfig } from "@/config/site";
import { kategori, mesin } from "@/lib/catalog";
import { salam, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import MarketplaceLinks from "./MarketplaceLinks";

export default function Footer() {
  return (
    <footer className="w sec" id="kontak">
      <div className="ft">
        <div>
          <h2>Bawa part lamanya ke toko</h2>
          <p>
            {siteConfig.alamat}
            <br />
            <a href={waLink(`${salam}, saya mau tanya part.`)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp {siteConfig.whatsappTampil}
            </a>
          </p>
          <div className="act">
            <a className="btn yel" target="_blank" rel="noopener noreferrer" href={waLink()}>
              <WhatsAppIcon /> Chat WhatsApp
            </a>
            <a className="btn wht" target="_blank" rel="noopener noreferrer" href={siteConfig.mapsLink}>
              Buka peta
            </a>
          </div>
          <MarketplaceLinks className="act mk" />
        </div>
        <div>
          <h3>Kategori</h3>
          <ul>
            {Object.entries(kategori).map(([k, v]) => (
              <li key={k}>
                <Link href={`/katalog/${k}`}>{v.nama}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Mesin</h3>
          <ul>
            {Object.entries(mesin).map(([k, v]) => (
              <li key={k}>
                <Link href={`/mesin/${k}`}>{v.nama}</Link>
              </li>
            ))}
            <li>
              <Link href="/tentang">Tentang kami</Link>
            </li>
            <li>
              <Link href="/kontak">Lokasi toko</Link>
            </li>
          </ul>
        </div>
      </div>
      <p style={{ marginTop: 32, color: "#b1b6c2", fontSize: 14 }}>
        {siteConfig.nama}.
        {siteConfig.katalogContoh && " Katalog contoh dengan gambar ilustrasi."} Stok, merek dan harga dikonfirmasi lewat
        WhatsApp.
      </p>
    </footer>
  );
}
