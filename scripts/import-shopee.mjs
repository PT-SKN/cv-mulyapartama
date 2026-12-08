// Impor katalog dari CSV Shopee ke src/data/products.json
// Pakai: node scripts/import-shopee.mjs data-import/shopee-catalogue.csv
// Kolom CSV: shopee_product_id,name,part_number,brand_on_shopee,price_idr,stock,status
// Kolom tambahan opsional: image_url (link foto), shopee_url (link produk)
// Foto: kalau ada data-import/shopee-photos.txt (baris "<nama-file>_<itemid>.jpg <hash>"),
// foto diambil dari https://cf.shopee.co.id/file/<hash> sesuai shopee_product_id.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Pakai: node scripts/import-shopee.mjs <file.csv>");
  process.exit(1);
}

function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((x) => x.trim()));
  const keys = head.map((h) => h.replace(/^﻿/, "").trim());
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

const has = (s, re) => re.test(s);

// ID toko Shopee cv.mulyapartama (dari link produk): dipakai untuk link langsung ke tiap produk.
const SHOPEE_SHOP_ID = "1637519939";

const photoFile = new URL("../data-import/shopee-photos.txt", import.meta.url);
const photos = new Map();
if (existsSync(photoFile)) {
  for (const line of readFileSync(photoFile, "utf8").split(/\r?\n/)) {
    const [name, hash] = line.trim().split(/\s+/);
    if (!name || !hash || !/^[a-z0-9-]+$/i.test(hash)) continue;
    const id = name.replace(/\.jpe?g$/i, "").split("_").pop();
    if (/^\d+$/.test(id)) photos.set(id, `https://cf.shopee.co.id/file/${hash}`);
  }
}

// Kategori jenis part (urutan menentukan prioritas)
const KATEGORI = [
  ["karet-penggilingan", /RUBBER ROLL|PECAH KULIT|PENGGILINGAN/],
  ["filter", /FILTER|ELEMENT|STRAINER|CLEANER|SARINGAN/],
  ["bearing-bush", /BEARING|\bBUSH|\bMETAL\b|LAHER/],
  ["seal-gasket", /SEAL|GASKET|PACKING|O-RING|ORING|\bBOOT\b|PERPAK/],
  ["part-mesin", /PISTON|RING SET|LINER|BORING|VALVE|KLEP|NOZZLE|INJECT|CONROD|CONNECTING|CRANK|CAMSHAFT|\bHEAD\b|PUMP|CARBURAT|COIL|CONDENSOR|NGK|BUSI|MANIFOLD|FUEL|SOLAR|GOVERNOR|STANG SEHER|EXHAUST|MUFFLER|RADIATOR/],
  ["gear-transmisi", /GEAR|SPROCKET|SHAFT|PINION|CHAIN|RANTAI|CLUTCH|KOPLING|COUPLING|BELT|PULLEY|BEVEL|KAMPAS|FACING|\bDISK\b|\bDISC\b|GIGI/],
  ["crawler-roller", /CRAWLER|ROLLER TRACK|TRACK ROLLER|\bTRACK\b|RODA|WHEEL|IDLER/],
];
const ART = {
  "karet-penggilingan": "roll", filter: "filter", "bearing-bush": "bearing", "seal-gasket": "seal",
  "part-mesin": "ring", "gear-transmisi": "sprocket", "crawler-roller": "chain", "komponen-lain": "gasket",
};
// Jenis mesin: hanya ditandai bila kata kuncinya tertulis jelas di nama produk
const MESIN = [
  ["diesel", /DIESEL|\bTF[\s-]?\d|\bYRD\b|\bYRY\b|\bCMP\s?\d/],
  ["traktor", /REVO|BROMO|ROTARY|\bTINE\b|TRAKTOR|TRACTOR|HAID TRAC/],
  ["penggilingan-padi", /RUBBER ROLL|PECAH KULIT|PENGGILINGAN/],
  ["rice-transplanter", /PLANTING|TRANSPLANT/],
  ["outboard", /MERCURY|OUTBOARD/],
  ["generator", /GENERATOR|GENEERATOR/],
  ["potong-rumput", /POTONG RUMPUT|BRUSH CUTTER/],
];

const slugify = (s) =>
  s.toLowerCase().replace(/["'`]/g, "").replace(/×/g, "x").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70).replace(/-+$/, "");

const rows = parseCSV(readFileSync(file, "utf8")).filter((r) => (r.status || "NORMAL").toUpperCase() === "NORMAL");
const used = new Set();
const out = rows.map((r) => {
  const nama = r.name.replace(/\s+/g, " ").trim();
  const U = nama.toUpperCase();
  const kategori = (KATEGORI.find(([, re]) => has(U, re)) || ["komponen-lain"])[0];
  const mesin = MESIN.filter(([, re]) => has(U, re)).map(([k]) => k);
  const merek = /MERCURY/.test(U) ? "Mercury" : /YAMAHA/.test(U) ? "Yamaha" : /DAI?ICHI/.test(U) ? "Daiichi"
    : /BRIGGS/.test(U) ? "Briggs & Stratton" : /YANMAR|YANMZAR/.test(U) ? "Yanmar" : "";
  let slug = slugify(nama) || r.shopee_product_id;
  if (used.has(slug)) slug = `${slug}-${r.shopee_product_id.slice(-6)}`;
  used.add(slug);
  const pn = r.part_number || "";
  return {
    slug,
    kode: pn,
    nama,
    kategori,
    gambar: ART[kategori],
    foto: r.image_url || photos.get(r.shopee_product_id) || "",
    keterangan: [merek, pn && `No. part ${pn}`].filter(Boolean).join(" · "),
    mesin,
    spekDiminta: "",
    satuan: /PER SET|\bSET\b/.test(U) ? "set" : "pcs",
    harga: Math.round(Number(r.price_idr) || 0),
    stok: r.stock === "" ? null : Math.max(0, parseInt(r.stock, 10) || 0),
    shopee: r.shopee_url || (/^\d+$/.test(r.shopee_product_id) ? `https://shopee.co.id/product/${SHOPEE_SHOP_ID}/${r.shopee_product_id}` : ""),
    shopeeId: r.shopee_product_id,
  };
});
out.sort((a, b) => a.nama.localeCompare(b.nama, "id"));
const target = new URL("../src/data/products.json", import.meta.url);
writeFileSync(target, JSON.stringify(out, null, 1) + "\n");
const count = (k) => Object.entries(out.reduce((m, p) => ((m[p[k]] = (m[p[k]] || 0) + 1), m), {}));
console.log(`${out.length} produk ditulis ke src/data/products.json (${out.filter((p) => p.foto).length} dengan foto)`);
console.log("Kategori:", count("kategori"));
console.log("Mesin:", Object.entries(out.flatMap((p) => p.mesin).reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {})));
if (!existsSync(target)) process.exit(1);
