import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToOrder from "@/components/AddToOrder";
import MarketplaceLinks from "@/components/MarketplaceLinks";
import Pic from "@/components/Pic";
import ProductCard from "@/components/ProductCard";
import { siteConfig } from "@/config/site";
import { formatHarga, formatStok, getProduct, kategori, mesin, products } from "@/lib/catalog";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produk/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = `${p.nama} — ${kategori[p.kategori].nama}`;
  const description = `${p.nama}, ${p.keterangan}. Dipakai di ${p.mesin.map((m) => mesin[m].nama.toLowerCase()).join(", ")}. ${p.harga > 0 ? formatHarga(p.harga) : "Tanya harga"} di ${siteConfig.nama}, Surabaya. Pesan lewat WhatsApp.`;
  return {
    title,
    description,
    alternates: { canonical: `/produk/${p.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.nama}`,
      description,
      url: `/produk/${p.slug}`,
      type: "website",
      ...(p.foto ? { images: [p.foto] } : {}),
    },
  };
}

export default async function ProdukPage({ params }: PageProps<"/produk/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const kat = kategori[p.kategori];
  const lain = products.filter((x) => x.kategori === p.kategori && x.slug !== p.slug).slice(0, 4);

  return (
    <div className="w">
      <Link className="back" href={`/katalog/${p.kategori}`}>
        ← {kat.nama}
      </Link>
      <div className="det">
        <Pic p={p} sizes="(min-width: 640px) 55vw, 100vw" preload />
        <div>
          <h1 style={{ fontSize: "clamp(30px,3.6vw,46px)" }}>{p.nama}</h1>
          <p>{p.keterangan}</p>
          <p className="pr">{formatHarga(p.harga)}</p>
          {formatStok(p.stok) && (
            <p className={p.stok === 0 ? "stok habis" : "stok"}>
              {formatStok(p.stok)}
              {p.stok === 0 && ". Tanya lewat WhatsApp kapan tersedia lagi."}
            </p>
          )}
          <AddToOrder slug={p.slug} spekDiminta={p.spekDiminta} />
          <MarketplaceLinks shopee={p.shopee} tokopedia={p.tokopedia} className="act mk" />
          <dl>
            <div>
              <dt>Kategori</dt>
              <dd>
                <Link href={`/katalog/${p.kategori}`}>{kat.nama}</Link>
              </dd>
            </div>
            <div>
              <dt>Dipakai di</dt>
              <dd>
                {p.mesin.map((m, i) => (
                  <span key={m}>
                    {i > 0 && ", "}
                    <Link href={`/mesin/${m}`}>{mesin[m].nama}</Link>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Satuan</dt>
              <dd>{p.satuan}</dd>
            </div>
          </dl>
          {siteConfig.katalogContoh && (
            <p className="note" style={{ marginTop: 16 }}>
              Katalog contoh dengan gambar ilustrasi. Stok, merek dan harga dikonfirmasi lewat WhatsApp.
            </p>
          )}
        </div>
      </div>
      {lain.length > 0 && (
        <section style={{ marginBottom: 56 }}>
          <div className="hd">
            <h2>Part lain di kategori ini</h2>
          </div>
          <ul className="rail">
            {lain.map((x) => (
              <ProductCard key={x.slug} p={x} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
