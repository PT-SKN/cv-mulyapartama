import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { products, usedKategori, usedMesin } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => ({ url: `${siteConfig.url}${p}` });
  return [
    ...["", "/katalog", "/tentang", "/kontak"].map(u),
    ...[...usedKategori].map((k) => u(`/katalog/${k}`)),
    ...[...usedMesin].map((m) => u(`/mesin/${m}`)),
    ...products.map((p) => u(`/produk/${p.slug}`)),
  ];
}
