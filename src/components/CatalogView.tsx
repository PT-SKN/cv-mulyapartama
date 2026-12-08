"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@/lib/search-query";
import { hayOf, searchProducts, type Product } from "@/lib/taxonomy";
import { salam, waLink } from "@/lib/whatsapp";
import ProductCard from "./ProductCard";

const STEP = 48;

export default function CatalogView({ title, products }: { title: string; products: Product[] }) {
  const q = useQuery();
  const [limit, setLimit] = useState(STEP);
  const hayMap = useMemo(() => new Map(products.map((p) => [p.slug, hayOf(p)])), [products]);
  const hasil = useMemo(
    () => searchProducts(products, q, (p) => hayMap.get(p.slug) ?? ""),
    [products, q, hayMap],
  );
  const tampil = hasil.slice(0, limit);

  return (
    <div>
      <h1 style={{ fontSize: "clamp(30px,3.6vw,46px)" }}>{q.trim() ? `Hasil untuk “${q.trim()}”` : title}</h1>
      <p className="note" aria-live="polite">
        {hasil.length} part{q.trim() && products.length !== hasil.length ? ` dari ${products.length}` : ""}
      </p>
      {hasil.length > 0 ? (
        <>
          <ul className="grid">
            {tampil.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </ul>
          {hasil.length > limit && (
            <button type="button" className="btn wht more" onClick={() => setLimit((l) => l + STEP)}>
              Tampilkan {Math.min(STEP, hasil.length - limit)} part lagi
            </button>
          )}
        </>
      ) : (
        <div>
          <p style={{ margin: "20px 0" }}>Part ini belum ada di katalog. Kirim nama, nomor part atau fotonya, kami bantu cek.</p>
          <a
            className="btn yel"
            target="_blank"
            rel="noopener noreferrer"
            href={waLink(`${salam}, apakah ada part ini: ${q.trim()}`)}
          >
            Tanya lewat WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
