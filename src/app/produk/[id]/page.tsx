import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductActions from "@/components/ProductActions";
import ProductCard from "@/components/ProductCard";
import StockBadge from "@/components/StockBadge";
import { formatRupiah } from "@/lib/format";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/produk/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) return {};
  return {
    title: `${p.nama} (${p.kode})`,
    description: `${p.nama}, kode ${p.kode}, cocok untuk ${p.kompatibel.join(", ")}. Harga ${formatRupiah(p.harga)}. Sparepart ${p.kategori.toLowerCase()} Yanmar Jawa Timur, pesan via WhatsApp.`,
    alternates: { canonical: `/produk/${p.id}` },
    openGraph: { images: [p.gambar] },
  };
}

export default async function ProdukPage({ params }: PageProps<"/produk/[id]">) {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) notFound();

  const terkait = products.filter((x) => x.kategori === p.kategori && x.id !== p.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <nav className="text-sm text-gray-500" aria-label="Breadcrumb">
        <Link href="/katalog" className="hover:text-brand">Katalog</Link>
        <span className="mx-2">/</span>
        <span>{p.kategori}</span>
      </nav>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <Image
          src={p.gambar}
          alt={p.nama}
          width={600}
          height={600}
          sizes="(min-width: 768px) 560px, 100vw"
          preload
          className="aspect-square w-full rounded-2xl bg-gray-100 object-cover"
        />
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-gray-500">{p.kategori}</p>
          <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">{p.nama}</h1>
          <p className="mt-4 text-3xl font-bold text-brand">{formatRupiah(p.harga)}</p>
          <div className="mt-2"><StockBadge stok={p.stok} /></div>

          <dl className="mt-6 divide-y divide-gray-200 rounded-2xl border border-gray-200">
            <div className="flex justify-between gap-4 p-4">
              <dt className="text-gray-500">Kode part</dt>
              <dd className="font-mono font-semibold text-gray-900">{p.kode}</dd>
            </div>
            <div className="flex justify-between gap-4 p-4">
              <dt className="text-gray-500">Cocok untuk</dt>
              <dd className="text-right font-semibold text-gray-900">{p.kompatibel.join(", ")}</dd>
            </div>
          </dl>

          <p className="mt-6 leading-relaxed text-gray-700">{p.deskripsi}</p>

          <div className="mt-8">
            <ProductActions product={p} />
          </div>
          <p className="mt-3 text-sm text-gray-500">
            Ragu part ini cocok? Kirim foto part lama lewat WhatsApp, kami cek dulu.
          </p>
        </div>
      </div>

      {terkait.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-gray-900">Produk terkait</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {terkait.map((x) => (
              <ProductCard key={x.id} product={x} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
