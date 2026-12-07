import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  return [
    ...["", "/katalog", "/tentang", "/kontak"].map((p) => ({ url: `${base}${p}` })),
    ...products.map((p) => ({ url: `${base}/produk/${p.id}` })),
  ];
}
