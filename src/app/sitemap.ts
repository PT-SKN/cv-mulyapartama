import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { kategori, mesin, products } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => ({ url: `${siteConfig.url}${p}` });
  return [
    ...["", "/katalog", "/tentang", "/kontak"].map(u),
    ...Object.keys(kategori).map((k) => u(`/katalog/${k}`)),
    ...Object.keys(mesin).map((m) => u(`/mesin/${m}`)),
    ...products.map((p) => u(`/produk/${p.slug}`)),
  ];
}
