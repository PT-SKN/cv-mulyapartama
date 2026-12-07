import Image from "next/image";
import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import type { Product } from "@/lib/products";
import ProductActions from "./ProductActions";
import StockBadge from "./StockBadge";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <Link href={`/produk/${product.id}`} className="block">
        <Image
          src={product.gambar}
          alt={product.nama}
          width={600}
          height={600}
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 50vw"
          className="aspect-square w-full bg-gray-100 object-cover"
          preload={priority}
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
          {product.kategori} · {product.kode}
        </p>
        <h3 className="font-semibold leading-snug text-gray-900">
          <Link href={`/produk/${product.id}`} className="hover:text-brand">
            {product.nama}
          </Link>
        </h3>
        <p className="text-lg font-bold text-brand">{formatRupiah(product.harga)}</p>
        <StockBadge stok={product.stok} />
        <div className="mt-auto pt-2">
          <ProductActions product={product} compact />
        </div>
      </div>
    </article>
  );
}
