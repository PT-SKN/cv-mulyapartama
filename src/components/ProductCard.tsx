import Link from "next/link";
import { formatHarga, formatStok, type Product } from "@/lib/taxonomy";
import Pic from "./Pic";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <li className="card">
      <Link href={`/produk/${p.slug}`}>
        <Pic p={p} />
        <b>{p.nama}</b>
        <small>{p.keterangan}</small>
        <strong>{formatHarga(p.harga)}</strong>
        {formatStok(p.stok) && <small className={p.stok === 0 ? "stok habis" : "stok"}>{formatStok(p.stok)}</small>}
      </Link>
    </li>
  );
}
