import data from "@/data/products.json";
import type { Product } from "./taxonomy";

export * from "./taxonomy";

export const products = data as Product[];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Kategori / mesin yang benar-benar punya produk. */
export const usedKategori = new Set(products.map((p) => p.kategori));
export const usedMesin = new Set(products.flatMap((p) => p.mesin));
