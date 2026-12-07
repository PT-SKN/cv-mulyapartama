# Website CV Mulyapartama

Company profile + katalog sparepart traktor & harvester, checkout lewat WhatsApp.
Next.js (App Router) + Tailwind CSS, tanpa database. Siap deploy ke Vercel.

## Menjalankan di komputer

```bash
npm install
npm run dev      # buka http://localhost:3000
npm run build    # cek build produksi
npm run lint
```

## Mengganti nomor WhatsApp & data toko

Semua ada di **`src/config/site.ts`**:

- `whatsapp`: nomor format internasional tanpa `+` dan spasi. Contoh `0812-3456-7890` jadi `"6281234567890"`.
- `whatsappTampil`: nomor yang tampil di halaman.
- `alamat`, `jamOperasional`, `mapsEmbedUrl`, `mapsLink`, `url` (domain asli untuk SEO).

> Nomor bawaan `6280000000000` adalah **nomor palsu**. Wajib diganti sebelum website online.

## Menambah / mengubah produk

Edit **`src/data/products.json`**. Satu produk:

```json
{
  "id": "filter-oli-tf70",
  "nama": "Filter Oli Mesin TF70 / TF85",
  "kode": "MP-FO-105",
  "kategori": "Traktor",
  "kompatibel": ["TF70", "TF85"],
  "harga": 45000,
  "stok": 120,
  "gambar": "/produk/filter-oli.webp",
  "deskripsi": "Penjelasan singkat produk.",
  "unggulan": true
}
```

- `id`: unik, huruf kecil dan tanda `-` saja (jadi alamat `/produk/<id>`).
- `kategori`: hanya `"Traktor"` atau `"Harvester"`.
- `harga` dan `stok`: angka tanpa titik. Stok `0` = tombol beli nonaktif.
- `unggulan: true`: tampil di Beranda (maks. 6).
- `gambar`: taruh foto di `public/produk/` lalu tulis `/produk/nama-file.jpg`. Foto persegi (mis. 800×800) paling rapi. Gambar otomatis dioptimasi oleh next/image.

Gambar contoh yang ada sekarang dibuat oleh `node scripts/make-placeholders.mjs` (jangan jalankan lagi setelah memakai foto asli, karena akan menimpa file dengan nama sama).

## Deploy ke Vercel

1. Push folder ini ke GitHub.
2. Masuk ke https://vercel.com (login pakai GitHub) > **Add New… > Project** > pilih repo ini > **Deploy**. Tidak perlu setting tambahan.
3. Setiap kali `products.json` atau file lain diubah dan di-push ke GitHub, Vercel otomatis deploy ulang.
4. Kalau sudah punya domain, tambahkan di **Project > Settings > Domains**, lalu ganti `url` di `src/config/site.ts`.
