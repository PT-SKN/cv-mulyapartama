import Link from "next/link";
import { Art, HeroArt } from "@/components/art/Art";
import ProductCard from "@/components/ProductCard";
import Rail from "@/components/Rail";
import { getProduct, kategori, type Product } from "@/lib/catalog";
import { salam, waLink } from "@/lib/whatsapp";
import type { CSSProperties } from "react";

const pilihan = [
  "pillow-block-ucp-205", "v-belt-b-52", "rubber-roll-6-inci", "sprocket-rs-40",
  "filter-solar", "ball-bearing-6205", "oil-seal-35-x-52-x-7", "rantai-rs-40",
]
  .map(getProduct)
  .filter((p): p is Product => Boolean(p));

export default function Home() {
  return (
    <>
      <section className="hero w">
        <HeroArt />
        <h1>Mesin berhenti?</h1>
        <p>Cari part-nya di sini. Bearing, V-belt, seal, rantai, part diesel dan penggilingan padi.</p>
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
          {Object.entries(kategori).map(([k, v]) => (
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
        <p>Ring piston, liner, gasket, nozzle dan filter. Siapkan merek dan tipe mesinnya.</p>
        <Link className="btn" href="/mesin/diesel">
          Lihat part diesel
        </Link>
      </section>

      <section className="w sec how" id="cara">
        <h2>Supaya part yang datang pas</h2>
        <ul>
          <li>
            <div className="pic"><Art name="seal" /></div>
            <h3>Baca kode di part lama</h3>
            <p>Bearing, V-belt dan oil seal biasanya punya kode atau ukuran tercetak di badannya.</p>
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
