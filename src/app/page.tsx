import Link from "next/link";
import { Art, HeroArt } from "@/components/art/Art";
import ProductCard from "@/components/ProductCard";
import Rail from "@/components/Rail";
import { kategori, products, type Product } from "@/lib/catalog";
import { salam, waLink } from "@/lib/whatsapp";
import type { CSSProperties } from "react";

// Deretan "Pilihan part": produk berstok dari tiap kategori, bergiliran.
const pilihan: Product[] = (() => {
  const per = Object.keys(kategori).map((k) =>
    products.filter((p) => p.kategori === k && (p.stok ?? 1) > 0 && p.harga > 0),
  );
  const out: Product[] = [];
  for (let i = 0; out.length < 10 && i < 10; i++) for (const list of per) if (list[i] && out.length < 10) out.push(list[i]);
  return out;
})();

// Dinding poster: 6 kategori dengan produk terbanyak (tanpa "Komponen lain").
const dinding = Object.entries(kategori)
  .map(([k, v]) => ({ k, v, n: products.filter((p) => p.kategori === k).length }))
  .filter((x) => x.n > 0 && x.k !== "komponen-lain")
  .sort((a, b) => b.n - a.n)
  .slice(0, 6);

export default function Home() {
  return (
    <>
      <section className="hero w">
        <HeroArt />
        <h1>Mesin berhenti?</h1>
        <p>
          Cari part-nya di sini. {products.length} part untuk mesin diesel, traktor, penggilingan padi, outboard dan
          generator.
        </p>
        <div>
          <Link className="btn" href="/katalog">
            Lihat semua part
          </Link>
          <a
            className="btn yel"
            target="_blank"
            rel="noopener noreferrer"
            href={waLink(`${salam}, saya mau kirim foto part lama.`)}
          >
            Kirim foto part lama
          </a>
        </div>
      </section>

      <section className="w sec">
        <div className="hd">
          <h2>Pilih kategori</h2>
        </div>
        <div className="wall">
          {dinding.map(({ k, v }) => (
            <Link key={k} href={`/katalog/${k}`} style={{ "--a": v.warna[0], "--b": v.warna[1] } as CSSProperties}>
              <Art name={v.art} />
              <span>{v.nama}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="w" aria-label="Pilihan part">
        <Rail title="Pilihan part">
          {pilihan.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </Rail>
      </section>

      <section className="w sec wide" style={{ marginTop: 48 }}>
        <Art name="liner" />
        <Art name="nozzle" />
        <h2>Turun mesin diesel</h2>
        <p>Ring piston, liner, gasket, nozzle dan filter. Siapkan merek, tipe mesin dan nomor part-nya.</p>
        <Link className="btn" href="/mesin/diesel">
          Lihat part diesel
        </Link>
      </section>

      <section className="w sec how" id="cara">
        <h2>Supaya part yang datang pas</h2>
        <ul>
          <li>
            <div className="pic"><Art name="seal" /></div>
            <h3>Cari nomor part</h3>
            <p>Nomor part biasanya tercetak di badan part atau di buku manual. Ketik nomornya di kolom cari.</p>
          </li>
          <li>
            <div className="pic"><Art name="filter" /></div>
            <h3>Foto pelat nama mesin</h3>
            <p>Untuk part diesel dan penggilingan, merek dan tipe mesin menentukan part yang cocok.</p>
          </li>
          <li>
            <div className="pic"><Art name="oring" /></div>
            <h3>Kode hilang? Ukur</h3>
            <p>Catat diameter dalam, diameter luar dan tebal dalam milimeter, lalu kirim bersama fotonya.</p>
          </li>
        </ul>
      </section>
    </>
  );
}
