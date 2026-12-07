"use client";

import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons";
import { clearCart, setQty, useCart } from "@/lib/cart";
import { formatRupiah } from "@/lib/format";
import type { Product } from "@/lib/products";
import { orderMessage, waLink } from "@/lib/whatsapp";

export default function CartView({ products }: { products: Product[] }) {
  const cart = useCart();
  const lines = cart
    .map((c) => {
      const p = products.find((x) => x.id === c.id);
      return p ? { product: p, qty: c.qty } : null;
    })
    .filter((l): l is { product: Product; qty: number } => l !== null);

  const total = lines.reduce((s, l) => s + l.product.harga * l.qty, 0);

  if (lines.length === 0) {
    return (
      <div className="mt-6 rounded-2xl bg-gray-50 p-8 text-center">
        <p className="text-gray-600">Keranjang masih kosong.</p>
        <Link
          href="/katalog"
          className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-brand px-6 font-semibold text-white hover:bg-brand-dark"
        >
          Lihat Katalog
        </Link>
      </div>
    );
  }

  const checkout = waLink(
    orderMessage(
      lines.map((l) => ({
        nama: l.product.nama,
        kode: l.product.kode,
        harga: l.product.harga,
        qty: l.qty,
      })),
    ),
  );

  return (
    <>
      <ul className="mt-6 divide-y divide-gray-200 rounded-2xl border border-gray-200">
        {lines.map(({ product: p, qty }) => (
          <li key={p.id} className="flex gap-3 p-3 sm:gap-4 sm:p-4">
            <Image
              src={p.gambar}
              alt={p.nama}
              width={96}
              height={96}
              className="h-20 w-20 shrink-0 rounded-xl bg-gray-100 object-cover sm:h-24 sm:w-24"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <Link href={`/produk/${p.id}`} className="font-semibold text-gray-900 hover:text-brand">
                {p.nama}
              </Link>
              <span className="font-mono text-sm text-gray-500">{p.kode}</span>
              <span className="mt-1 font-bold text-brand">{formatRupiah(p.harga)}</span>
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Kurangi ${p.nama}`}
                  onClick={() => setQty(p.id, qty - 1)}
                  className="h-11 w-11 rounded-lg border border-gray-300 text-xl font-bold text-gray-800 hover:bg-gray-100"
                >
                  −
                </button>
                <span className="w-8 text-center text-lg font-semibold" aria-live="polite">{qty}</span>
                <button
                  type="button"
                  aria-label={`Tambah ${p.nama}`}
                  onClick={() => setQty(p.id, qty + 1)}
                  className="h-11 w-11 rounded-lg border border-gray-300 text-xl font-bold text-gray-800 hover:bg-gray-100"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setQty(p.id, 0)}
                  className="ml-auto h-11 px-2 text-sm font-medium text-gray-500 hover:text-brand"
                >
                  Hapus
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl bg-gray-50 p-5">
        <div className="flex items-center justify-between text-lg">
          <span className="text-gray-700">Total</span>
          <span className="text-2xl font-extrabold text-gray-900">{formatRupiah(total)}</span>
        </div>
        <p className="mt-1 text-sm text-gray-500">Belum termasuk ongkos kirim. Ongkir dikonfirmasi lewat WhatsApp.</p>
        <a
          href={checkout}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-wa-dark text-lg font-bold text-white hover:brightness-95"
        >
          <WhatsAppIcon /> Checkout via WhatsApp
        </a>
        <p className="mt-3 text-center text-sm text-gray-500">
          Pesan otomatis berisi daftar barang. Tinggal isi nama dan alamat pengiriman lalu kirim.
        </p>
        <button
          type="button"
          onClick={clearCart}
          className="mt-4 w-full py-2 text-sm font-medium text-gray-500 hover:text-brand"
        >
          Kosongkan keranjang
        </button>
      </div>
    </>
  );
}
