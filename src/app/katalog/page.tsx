import type { Metadata } from "next";
import Shop from "@/components/Shop";
import { products } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Katalog sparepart mesin industri",
  description:
    "Katalog bearing, V-belt, pulley, oil seal, rantai, sprocket, part penggilingan padi dan part mesin diesel. CV Mulya Partama, Surabaya.",
  alternates: { canonical: "/katalog" },
};

export default function KatalogPage() {
  return <Shop title="Semua part" products={products} active="/katalog" />;
}
