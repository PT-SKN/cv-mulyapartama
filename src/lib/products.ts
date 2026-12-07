import data from "@/data/products.json";

export type Kategori = "Traktor" | "Harvester";

export type Product = {
  id: string;
  nama: string;
  kode: string;
  kategori: Kategori;
  kompatibel: string[];
  harga: number;
  stok: number;
  gambar: string;
  deskripsi: string;
  unggulan?: boolean;
};

export const products = data as Product[];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export const featuredProducts = products.filter((p) => p.unggulan).slice(0, 6);
