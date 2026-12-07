"use client";

import { searchProducts, type Product } from "@/lib/catalog";
import { useQuery } from "@/lib/search-query";
import { salam, waLink } from "@/lib/whatsapp";
import ProductCard from "./ProductCard";

export default function CatalogView({ title, products }: { title: string; products: Product[] }) {
  const q = useQuery();
  const hasil = searchProducts(products, q);
  return (
    <div>
      <h1 style={{ fontSize: "clamp(30px,3.6vw,46px)" }}>{q.trim() ? `Hasil untuk “${q.trim()}”` : title}</h1>
      <p className="note" aria-live="polite">
        {hasil.length} part{q.trim() && products.length !== hasil.length ? ` dari ${products.length}` : ""}
      </p>
      {hasil.length > 0 ? (
        <ul className="grid">
          {hasil.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </ul>
      ) : (
        <div>
          <p style={{ margin: "20px 0" }}>Part ini belum ada di katalog. Kirim nama atau fotonya, kami bantu cek.</p>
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
