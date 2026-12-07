"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Kategori, Product } from "@/lib/products";

const filters: { label: string; value: Kategori | "Semua" }[] = [
  { label: "Semua", value: "Semua" },
  { label: "Traktor", value: "Traktor" },
  { label: "Harvester", value: "Harvester" },
];

export default function CatalogGrid({ products }: { products: Product[] }) {
  const [kategori, setKategori] = useState<Kategori | "Semua">("Semua");
  const [q, setQ] = useState("");

  const hasil = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products.filter((p) => {
      if (kategori !== "Semua" && p.kategori !== kategori) return false;
      if (!term) return true;
      return [p.nama, p.kode, p.deskripsi, ...p.kompatibel]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [products, kategori, q]);

  return (
    <>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Cari produk</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari: filter oli, MP-VB, TF85..."
            className="h-12 w-full rounded-xl border border-gray-300 px-4 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <div className="flex gap-2" role="group" aria-label="Filter kategori">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setKategori(f.value)}
              aria-pressed={kategori === f.value}
              className={`h-12 flex-1 rounded-xl px-4 font-semibold sm:flex-none ${
                kategori === f.value
                  ? "bg-brand text-white"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-500" aria-live="polite">
        {hasil.length} produk ditemukan
      </p>

      <h2 className="sr-only">Daftar produk</h2>
      {hasil.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {hasil.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 2} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl bg-gray-50 p-8 text-center text-gray-600">
          Part yang dicari belum ada di katalog. Tanya langsung lewat tombol WhatsApp ya, siapa tahu
          stoknya ada di gudang.
        </div>
      )}
    </>
  );
}
