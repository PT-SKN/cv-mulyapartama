import type { Metadata } from "next";
import Shop from "@/components/Shop";
import { products } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Katalog sparepart",
  description:
    "Katalog lengkap sparepart CV Mulya Partama Surabaya: part Yanmar mesin diesel dan traktor, rubber roll penggilingan padi, part outboard Mercury dan generator. Cari dengan nomor part.",
  alternates: { canonical: "/katalog" },
};

export default function KatalogPage() {
  return <Shop title="Semua part" products={products} active="/katalog" />;
}
