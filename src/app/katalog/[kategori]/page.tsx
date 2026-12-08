import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shop from "@/components/Shop";
import { kategori, products, usedKategori } from "@/lib/catalog";

export function generateStaticParams() {
  return [...usedKategori].map((k) => ({ kategori: k }));
}

export async function generateMetadata({ params }: PageProps<"/katalog/[kategori]">): Promise<Metadata> {
  const { kategori: k } = await params;
  const kat = kategori[k];
  if (!kat) return {};
  return {
    title: `${kat.nama} — sparepart mesin Surabaya`,
    description: `Pilihan ${kat.nama.toLowerCase()} di CV Mulya Partama, Jl. Kedungdoro 161, Surabaya. Pesan lewat WhatsApp.`,
    alternates: { canonical: `/katalog/${k}` },
  };
}

export default async function KategoriPage({ params }: PageProps<"/katalog/[kategori]">) {
  const { kategori: k } = await params;
  const kat = kategori[k];
  if (!kat) notFound();
  return <Shop title={kat.nama} products={products.filter((p) => p.kategori === k)} active={`/katalog/${k}`} />;
}
