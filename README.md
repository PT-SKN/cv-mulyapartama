# Website CV Mulya Partama

Toko sparepart mesin industri, Jl. Kedungdoro 161, Surabaya. Katalog + laci pesanan yang dikirim lewat WhatsApp.
Next.js (App Router) + Tailwind CSS, tanpa database. Deploy otomatis ke Vercel dari branch `main`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Nomor WhatsApp, alamat, peta
Semua di **`src/config/site.ts`**. `whatsapp` memakai format `62…` tanpa `+` dan spasi.
`katalogContoh: true` menampilkan catatan "Katalog contoh"; ubah ke `false` setelah data produk asli diisi.

## Produk
Edit **`src/data/products.json`**:

| Kolom | Isi |
|---|---|
| `slug` | alamat halaman, huruf kecil dan `-` (jadi `/produk/<slug>`) |
| `kode`, `nama`, `keterangan` | ikut dicari di kolom pencarian |
| `kategori` | `bearing`, `v-belt-pulley`, `seal-packing`, `rantai-gear`, `part-penggilingan`, `part-diesel` |
| `mesin` | daftar dari `penggilingan-padi`, `diesel`, `konveyor`, `pompa` |
| `gambar` | nama gambar SVG: bearing, pillow, belt, pulley, seal, oring, packing, chain, sprocket, coupling, roll, screen, stone, bucket, ring, nozzle, filter, gasket, liner |
| `foto` | opsional, mis. `/produk/6205.jpg` (taruh di `public/produk/`). Kalau kosong, pakai gambar SVG |
| `spekDiminta` | pertanyaan yang muncul di halaman produk (mis. "Jumlah gigi dan lubang as"); kosongkan bila tidak perlu |
| `satuan` | pcs, set, meter, roll |
| `harga` | angka tanpa titik; `0` = tampil "Tanya harga" |

Nama kategori & mesin ada di `src/lib/catalog.ts`.

## Impor ulang dari Shopee
Ekspor katalog Shopee ke CSV (kolom: `shopee_product_id,name,part_number,brand_on_shopee,price_idr,stock,status`, opsional `image_url`, `shopee_url`), simpan sebagai `data-import/shopee-catalogue.csv`, lalu:

```bash
node scripts/import-shopee.mjs data-import/shopee-catalogue.csv
```

Skrip menulis ulang `src/data/products.json` (kategori dan jenis mesin ditebak dari kata kunci di nama produk; aturannya di bagian atas skrip).

## Logo & banner toko

1. Taruh file di `public/brand/` (logo persegi PNG, mis. 512×512; banner 1200×400 JPG/PNG).
2. Isi di `src/config/site.ts`: `logo: "/brand/logo.png"` dan `banners: ["/brand/banner-1.jpg"]`.
3. Kosong = logo huruf "MP" dan banner bawaan.
