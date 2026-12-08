import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { kategori, usedKategori } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Tentang kami",
  description: "CV Mulya Partama, toko sparepart mesin diesel, traktor, penggilingan padi, outboard dan generator di Jl. Kedungdoro 161, Surabaya.",
  alternates: { canonical: "/tentang" },
};

export default function TentangPage() {
  return (
    <div className="w sec">
      <h1 style={{ fontSize: "clamp(36px,5vw,64px)", marginBottom: 24 }}>Tentang {siteConfig.nama}</h1>
      <div className="prose-dark">
        <p>
          {siteConfig.nama} adalah toko sparepart di {siteConfig.alamat}. Kami menjual part untuk mesin diesel,
          traktor, rice transplanter, penggilingan padi, motor tempel (outboard) dan generator. Toko kami juga ada di
          Shopee dan Tokopedia.
        </p>
        <p>
          Bawa part lama Anda ke toko, atau kirim foto dan ukurannya lewat WhatsApp. Kami bantu carikan yang pas.
        </p>
      </div>
      <h2 style={{ marginTop: 40 }}>Yang kami jual</h2>
      <div className="chips">
        {Object.entries(kategori).filter(([k]) => usedKategori.has(k)).map(([k, v]) => (
          <Link key={k} href={`/katalog/${k}`}>{v.nama}</Link>
        ))}
      </div>
    </div>
  );
}
