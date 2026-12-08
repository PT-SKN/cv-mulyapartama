import { siteConfig } from "@/config/site";

const ok = (u?: string) => Boolean(u && /^https:\/\//.test(u));

/** Tombol "Beli di Shopee / Tokopedia". Tidak tampil kalau link belum diisi. */
export default function MarketplaceLinks({
  shopee = siteConfig.shopee,
  tokopedia = siteConfig.tokopedia,
  className = "act",
}: {
  shopee?: string;
  tokopedia?: string;
  className?: string;
}) {
  const s = ok(shopee) ? shopee : ok(siteConfig.shopee) ? siteConfig.shopee : "";
  const t = ok(tokopedia) ? tokopedia : ok(siteConfig.tokopedia) ? siteConfig.tokopedia : "";
  if (!s && !t) return null;
  // Link produk sendiri -> "Beli di …"; kalau hanya link toko -> "Toko kami di …".
  const label = (url: string, nama: string) =>
    url === siteConfig.shopee || url === siteConfig.tokopedia ? `Toko kami di ${nama}` : `Beli di ${nama}`;
  return (
    <div className={className}>
      {s && (
        <a className="btn line" href={s} target="_blank" rel="noopener noreferrer">
          {label(s, "Shopee")}
        </a>
      )}
      {t && (
        <a className="btn line" href={t} target="_blank" rel="noopener noreferrer">
          {label(t, "Tokopedia")}
        </a>
      )}
    </div>
  );
}
