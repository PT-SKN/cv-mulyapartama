// Membuat gambar placeholder produk (webp) di public/produk.
// Jalankan: node scripts/make-placeholders.mjs
import sharp from "sharp";
import { readFile } from "node:fs/promises";

const products = JSON.parse(await readFile(new URL("../src/data/products.json", import.meta.url)));
for (const p of products) {
  const color = p.kategori === "Traktor" ? "#f3f4f6" : "#fef2f2";
  const words = p.nama.split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 18) { lines.push(cur.trim()); cur = w; } else cur += " " + w;
  }
  lines.push(cur.trim());
  const text = lines.map((l, i) => `<text x="300" y="${270 + i * 44}" font-size="36" font-family="sans-serif" font-weight="700" fill="#374151" text-anchor="middle">${l}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
  <rect width="600" height="600" fill="${color}"/>
  <circle cx="300" cy="170" r="60" fill="none" stroke="#d1121a" stroke-width="14"/>
  <circle cx="300" cy="170" r="20" fill="#d1121a"/>
  ${text}
  <text x="300" y="540" font-size="26" font-family="monospace" fill="#6b7280" text-anchor="middle">${p.kode} · FOTO CONTOH</text>
</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(new URL(`../public${p.gambar}`, import.meta.url).pathname);
}
console.log(`Selesai: ${products.length} gambar`);
