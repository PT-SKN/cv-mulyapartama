import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/icons";
import WhatsAppNumber from "@/components/WhatsAppNumber";
import { siteConfig } from "@/config/site";
import { featuredProducts } from "@/lib/products";
import { generalMessage, waLink } from "@/lib/whatsapp";

const keunggulan = [
  { judul: "Harga bersaing", isi: "Harga tangan pertama dari distributor, cocok untuk petani dan bengkel." },
  { judul: "Distributor Jawa Timur", isi: "Melayani petani, bengkel, dan jasa panen di seluruh Jatim." },
  { judul: "Stok ready", isi: "Part fast-moving selalu tersedia, tidak perlu inden lama." },
  { judul: "Kirim cepat", isi: "Pesanan dikirim ke seluruh kota dan kabupaten di Jawa Timur." },
];

const langkah = [
  { judul: "Pilih part", isi: "Cari di katalog berdasarkan nama, kode part, atau model mesin." },
  { judul: "Masukkan keranjang", isi: "Tambah semua part yang dibutuhkan, atur jumlahnya." },
  { judul: "Checkout via WhatsApp", isi: "Pesanan otomatis terkirim ke WA kami. Isi nama dan alamat." },
  { judul: "Bayar & terima barang", isi: "Kami konfirmasi ongkir, lalu barang langsung dikirim." },
];

export default function Home() {
  return (
    <>
      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <p className="font-semibold text-brand">Distributor sparepart se-Jawa Timur</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight text-gray-900 sm:text-5xl">
            Sparepart traktor & harvester Yanmar, harga bersaing, siap kirim se-Jatim
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Filter, v-belt, bearing, pisau potong, sampai part mesin. Cari di katalog, pesan lewat WhatsApp, beres.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-wa-dark px-6 text-lg font-bold text-white hover:brightness-95"
            >
              <WhatsAppIcon /> Pesan via WhatsApp
            </a>
            <Link
              href="/katalog"
              className="flex min-h-14 items-center justify-center rounded-xl border-2 border-gray-900 px-6 text-lg font-bold text-gray-900 hover:bg-gray-900 hover:text-white"
            >
              Lihat Katalog
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Kenapa beli di sini?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {keunggulan.map((k) => (
            <div key={k.judul} className="rounded-2xl border border-gray-200 p-5">
              <div className="h-1.5 w-10 rounded bg-brand" />
              <h3 className="mt-4 text-lg font-bold text-gray-900">{k.judul}</h3>
              <p className="mt-1 text-gray-600">{k.isi}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Produk unggulan</h2>
          <Link href="/katalog" className="font-semibold text-brand hover:underline">
            Semua produk →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Cara pesan</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {langkah.map((l, i) => (
            <li key={l.judul} className="rounded-2xl bg-gray-50 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-bold text-gray-900">{l.judul}</h3>
              <p className="mt-1 text-gray-600">{l.isi}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="rounded-3xl bg-gray-900 px-6 py-10 text-white sm:px-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Bingung cari part yang cocok?</h2>
          <p className="mt-2 max-w-xl text-gray-300">
            Kirim foto part lama atau sebut model mesinnya. Tim kami bantu carikan.
          </p>
          <div className="mt-6 grid gap-2 text-gray-200 sm:grid-cols-3">
            <p><span className="block text-sm text-gray-400">WhatsApp</span><WhatsAppNumber className="text-white [&_svg]:text-wa" /></p>
            <p><span className="block text-sm text-gray-400">Alamat</span>{siteConfig.alamat}</p>
            <p><span className="block text-sm text-gray-400">Jam buka</span>{siteConfig.jamOperasional[0].hari}, {siteConfig.jamOperasional[0].jam}</p>
          </div>
          <a
            href={waLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-14 items-center gap-2 rounded-xl bg-wa-dark px-6 text-lg font-bold text-white hover:brightness-95"
          >
            <WhatsAppIcon /> Chat sekarang
          </a>
        </div>
      </section>
    </>
  );
}
