import Link from "next/link";
import { siteConfig } from "@/config/site";
import { kategori, mesin, usedKategori, usedMesin, type Product } from "@/lib/catalog";
import CatalogView from "./CatalogView";

export default function Shop({
  title,
  products,
  active,
}: {
  title: string;
  products: Product[];
  active: string;
}) {
  const cur = (href: string) => (href === active ? ("page" as const) : undefined);
  return (
    <div className="w">
      <div className="shop">
        <aside aria-label="Filter">
          <h3>Kategori</h3>
          <ul>
            <li>
              <Link href="/katalog" aria-current={cur("/katalog")}>Semua part</Link>
            </li>
            {Object.entries(kategori).filter(([k]) => usedKategori.has(k)).map(([k, v]) => (
              <li key={k}>
                <Link href={`/katalog/${k}`} aria-current={cur(`/katalog/${k}`)}>{v.nama}</Link>
              </li>
            ))}
          </ul>
          <h3>Mesin</h3>
          <ul>
            {Object.entries(mesin).filter(([m]) => usedMesin.has(m)).map(([k, v]) => (
              <li key={k}>
                <Link href={`/mesin/${k}`} aria-current={cur(`/mesin/${k}`)}>{v.nama}</Link>
              </li>
            ))}
          </ul>
        </aside>
        <div>
          <CatalogView title={title} products={products} />
          <p className="note" style={{ marginTop: 32 }}>
            {siteConfig.katalogContoh ? "Katalog contoh dengan gambar ilustrasi. " : "Foto dari toko Shopee kami. "}
            Harga dan stok mengikuti toko Shopee kami; ketersediaan dikonfirmasi lewat WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
}
