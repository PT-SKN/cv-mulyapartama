import type { Metadata } from "next";
import CartView from "./CartView";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Keranjang Belanja",
  description: "Cek pesanan sparepart Anda lalu checkout lewat WhatsApp.",
  robots: { index: false },
};

export default function KeranjangPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-gray-900">Keranjang</h1>
      <CartView products={products} />
    </div>
  );
}
