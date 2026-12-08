import data from "@/data/products.json";

export type PartArt =
  | "bearing" | "pillow" | "belt" | "pulley" | "seal" | "oring" | "packing" | "chain"
  | "sprocket" | "coupling" | "roll" | "screen" | "stone" | "bucket" | "ring" | "nozzle"
  | "filter" | "gasket" | "liner";

export type Product = {
  slug: string;
  kode: string;
  nama: string;
  kategori: string;
  gambar: PartArt;
  foto: string;
  keterangan: string;
  mesin: string[];
  spekDiminta: string;
  satuan: string;
  harga: number;
  /** Jumlah stok. Kosongkan (null) kalau tidak mau ditampilkan. */
  stok?: number | null;
  /** Link produk ini di Shopee / Tokopedia (opsional; kalau kosong pakai link toko). */
  shopee?: string;
  tokopedia?: string;
};

export const products = data as Product[];

export const kategori: Record<string, { nama: string; art: PartArt; warna: [string, string] }> = {
  bearing: { nama: "Bearing", art: "bearing", warna: ["#3f7bf0", "#071a45"] },
  "v-belt-pulley": { nama: "V-belt & pulley", art: "pulley", warna: ["#e0452f", "#3a0907"] },
  "seal-packing": { nama: "Seal & packing", art: "seal", warna: ["#b9c0cc", "#262a33"] },
  "rantai-gear": { nama: "Rantai & gear", art: "sprocket", warna: ["#f07a1c", "#431a02"] },
  "part-penggilingan": { nama: "Penggilingan padi", art: "roll", warna: ["#2f9b58", "#05291a"] },
  "part-diesel": { nama: "Mesin diesel", art: "filter", warna: ["#e8b512", "#4a3200"] },
};

export const mesin: Record<string, { nama: string; judul: string }> = {
  "penggilingan-padi": { nama: "Penggilingan padi", judul: "Part penggilingan padi" },
  diesel: { nama: "Diesel", judul: "Part mesin diesel" },
  konveyor: { nama: "Konveyor", judul: "Part konveyor" },
  pompa: { nama: "Pompa", judul: "Part pompa" },
};

export function formatStok(stok: number | null | undefined) {
  if (stok === null || stok === undefined) return "";
  return stok > 0 ? `Stok ${stok.toLocaleString("id-ID")}` : "Stok habis";
}

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatHarga = (n: number) =>
  n > 0 ? "Rp " + n.toLocaleString("id-ID") : "Tanya harga";

/** Huruf kecil, × jadi x, buang semua selain huruf/angka: "B-52" dan "b 52" sama-sama "b52". */
export const norm = (s: string) =>
  s.toLowerCase().replace(/×/g, "x").replace(/[^a-z0-9]/g, "");

export function searchProducts(list: Product[], q: string) {
  const query = q.trim();
  if (!query) return list;
  const full = norm(query);
  const words = query.split(/\s+/).map(norm).filter(Boolean);
  const hayOf = (p: Product) =>
    norm(
      [p.kode, p.nama, p.keterangan, kategori[p.kategori]?.nama ?? "", ...p.mesin.map((m) => mesin[m]?.nama ?? m)].join(" "),
    );
  // Utamakan yang cocok utuh ("b 52" -> "b52" -> V-belt B-52); kalau tidak ada, cocokkan per kata.
  const utuh = full ? list.filter((p) => hayOf(p).includes(full)) : [];
  if (utuh.length) return utuh;
  return words.length ? list.filter((p) => words.every((w) => hayOf(p).includes(w))) : [];
}
