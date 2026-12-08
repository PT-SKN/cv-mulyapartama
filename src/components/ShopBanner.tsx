import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { HeroArt } from "./art/Art";
import { LogoMark } from "./Logo";
import { waLink, salam } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

const ok = (u: string) => /^https:\/\//.test(u);

/** Kepala toko ala marketplace: banner + logo + nama toko + tombol. */
export default function ShopBanner({ jumlah }: { jumlah: number }) {
  const banners = siteConfig.banners.filter((b) => b.startsWith("/"));
  return (
    <section className="shophead w" aria-label="Profil toko">
      {banners.length > 0 ? (
        <div className="banners">
          {banners.map((src, i) => (
            <div className="banner" key={src}>
              <Image
                src={src}
                alt={`Banner ${siteConfig.nama} ${i + 1}`}
                width={1200}
                height={400}
                sizes="(max-width: 1240px) 100vw, 1200px"
                preload={i === 0}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="banner banner-def">
          <HeroArt />
          <div className="bd">
            <h1>Mesin berhenti?</h1>
            <p>
              Cari part-nya di sini. {jumlah} part untuk mesin diesel, traktor, penggilingan padi, outboard dan generator.
            </p>
            <div className="acts">
              <Link className="btn wht" href="/katalog">
                Lihat semua part
              </Link>
              <a className="btn yel" target="_blank" rel="noopener noreferrer" href={waLink(`${salam}, saya mau kirim foto part lama.`)}>
                Kirim foto part lama
              </a>
            </div>
          </div>
        </div>
      )}
      <div className="shopcard">
        <LogoMark size={72} />
        <div className="who">
          {banners.length > 0 ? <h1>{siteConfig.nama}</h1> : <h2>{siteConfig.nama}</h2>}
          <p>Sparepart mesin pertanian, diesel & outboard · {siteConfig.alamat}</p>
        </div>
        <div className="shopacts">
          <a className="btn yel" href={waLink(`${salam}, saya mau tanya part.`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-4 w-4" /> Chat WhatsApp
          </a>
          {ok(siteConfig.shopee) && (
            <a className="btn wht" href={siteConfig.shopee} target="_blank" rel="noopener noreferrer">Shopee</a>
          )}
          {ok(siteConfig.tokopedia) && (
            <a className="btn wht" href={siteConfig.tokopedia} target="_blank" rel="noopener noreferrer">Tokopedia</a>
          )}
        </div>
      </div>
    </section>
  );
}
