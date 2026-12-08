// Data kategori & mesin (tanpa daftar produk, aman dipakai di komponen klien).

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
  /** Jumlah stok. null = tidak ditampilkan. */
  stok?: number | null;
  /** Link produk ini di Shopee / Tokopedia (opsional; kalau kosong pakai link toko). */
  shopee?: string;
  tokopedia?: string;
  shopeeId?: string;
};

export const kategori: Record<string, { nama: string; art: PartArt; warna: [string, string] }> = {
  "part-mesin": { nama: "Part mesin", art: "ring", warna: ["#e8b512", "#4a3200"] },
  "gear-transmisi": { nama: "Gear & transmisi", art: "sprocket", warna: ["#f07a1c", "#431a02"] },
  "seal-gasket": { nama: "Seal & gasket", art: "seal", warna: ["#b9c0cc", "#262a33"] },
  "bearing-bush": { nama: "Bearing & bush", art: "bearing", warna: ["#3f7bf0", "#071a45"] },
  filter: { nama: "Filter", art: "filter", warna: ["#5b8def", "#0b1f4d"] },
  "karet-penggilingan": { nama: "Rubber roll", art: "roll", warna: ["#2f9b58", "#05291a"] },
  "crawler-roller": { nama: "Crawler & roller", art: "chain", warna: ["#8a94a6", "#1a1d24"] },
  "komponen-lain": { nama: "Komponen lain", art: "gasket", warna: ["#e0452f", "#3a0907"] },
};

export const mesin: Record<string, { nama: string; judul: string }> = {
  diesel: { nama: "Mesin diesel", judul: "Part mesin diesel" },
  outboard: { nama: "Outboard", judul: "Part motor tempel (outboard)" },
  generator: { nama: "Generator", judul: "Part generator" },
  traktor: { nama: "Traktor", judul: "Part traktor" },
  "penggilingan-padi": { nama: "Penggilingan padi", judul: "Part penggilingan padi" },
  "rice-transplanter": { nama: "Rice transplanter", judul: "Part rice transplanter" },
  "potong-rumput": { nama: "Potong rumput", judul: "Mesin potong rumput" },
};

export const formatHarga = (n: number) => (n > 0 ? "Rp " + n.toLocaleString("id-ID") : "Tanya harga");

export function formatStok(stok: number | null | undefined) {
  if (stok === null || stok === undefined) return "";
  return stok > 0 ? `Stok ${stok.toLocaleString("id-ID")}` : "Stok habis";
}

/** Huruf kecil, × jadi x, buang semua selain huruf/angka: "B-52" dan "b 52" sama-sama "b52". */
export const norm = (s: string) => s.toLowerCase().replace(/×/g, "x").replace(/[^a-z0-9]/g, "");

export const hayOf = (p: Product) =>
  norm([p.kode, p.nama, p.keterangan, kategori[p.kategori]?.nama ?? "", ...p.mesin.map((m) => mesin[m]?.nama ?? m)].join(" "));

/** Utamakan yang cocok utuh ("b 52" -> "b52"); kalau tidak ada, cocokkan per kata. */
export function searchProducts<T extends Product>(list: T[], q: string, hay: (p: T) => string = hayOf) {
  const query = q.trim();
  if (!query) return list;
  const full = norm(query);
  const words = query.split(/\s+/).map(norm).filter(Boolean);
  const utuh = full ? list.filter((p) => hay(p).includes(full)) : [];
  if (utuh.length) return utuh;
  return words.length ? list.filter((p) => words.every((w) => hay(p).includes(w))) : [];
}
