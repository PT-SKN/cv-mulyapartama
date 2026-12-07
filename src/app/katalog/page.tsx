import type { Metadata } from "next";
import CatalogGrid from "./CatalogGrid";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Katalog Sparepart Traktor & Harvester Yanmar",
  description:
    "Katalog sparepart traktor Yanmar dan sparepart harvester Yanmar: filter oli, filter solar, v-belt, bearing, pisau potong. Stok ready, kirim se-Jawa Timur.",
  alternates: { canonical: "/katalog" },
};

export default function KatalogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-gray-900">Katalog Produk</h1>
      <p className="mt-2 text-gray-600">
        Cari berdasarkan nama part, kode part, atau model mesin.
      </p>
      <CatalogGrid products={products} />
    </div>
  );
}
