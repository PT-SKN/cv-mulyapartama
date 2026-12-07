"use client";

import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { orderMessage, waLink } from "@/lib/whatsapp";
import type { Product } from "@/lib/products";
import { CartIcon, CheckIcon, WhatsAppIcon } from "./icons";

type Props = {
  product: Pick<Product, "id" | "nama" | "kode" | "harga" | "stok">;
  compact?: boolean;
};

export default function ProductActions({ product, compact }: Props) {
  const [added, setAdded] = useState(false);
  const habis = product.stok <= 0;

  function handleAdd() {
    addToCart(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  const buyLink = waLink(
    orderMessage([{ nama: product.nama, kode: product.kode, harga: product.harga, qty: 1 }]),
  );

  const base = `flex min-h-12 w-full items-center justify-center gap-2 rounded-xl font-semibold transition ${
    compact ? "px-2 text-sm sm:text-base" : "px-4"
  }`;

  return (
    <div className={compact ? "grid gap-2" : "grid gap-3 sm:grid-cols-2"}>
      <button
        type="button"
        onClick={handleAdd}
        disabled={habis}
        className={`${base} ${
          habis
            ? "cursor-not-allowed bg-gray-200 text-gray-500"
            : added
              ? "bg-gray-900 text-white"
              : "bg-brand text-white hover:bg-brand-dark"
        }`}
      >
        {added ? <CheckIcon className="h-5 w-5 shrink-0" /> : <CartIcon className="h-5 w-5 shrink-0" />}
        {habis
          ? "Stok habis"
          : added
            ? compact ? "Masuk" : "Masuk keranjang"
            : compact ? "+ Keranjang" : "Tambah ke Keranjang"}
      </button>
      <a
        href={buyLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} border-2 border-wa text-wa-dark hover:bg-green-50`}
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        {habis ? "Tanya stok" : compact ? "Pesan WA" : "Pesan via WhatsApp"}
      </a>
    </div>
  );
}
