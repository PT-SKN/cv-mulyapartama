import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { kategori } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Tentang kami",
  description: "CV Mulya Partama, toko sparepart mesin industri di Jl. Kedungdoro 161, Surabaya.",
  alternates: { canonical: "/tentang" },
};

export default function TentangPage() {
  return (
    <div className="w sec">
      <h1 style={{ fontSize: "clamp(36px,5vw,64px)", marginBottom: 24 }}>Tentang {siteConfig.nama}</h1>
      <div className="prose-dark">
        <p>
          {siteConfig.nama} adalah toko sparepart mesin industri di {siteConfig.alamat}. Kami menyediakan bearing,
          V-belt dan pulley, seal dan packing, rantai dan gear, serta part untuk penggilingan padi dan mesin diesel.
        </p>
        <p>
          Bawa part lama Anda ke toko, atau kirim foto dan ukurannya lewat WhatsApp. Kami bantu carikan yang pas.
        </p>
      </div>
      <h2 style={{ marginTop: 40 }}>Yang kami jual</h2>
      <div className="chips">
        {Object.entries(kategori).map(([k, v]) => (
          <Link key={k} href={`/katalog/${k}`}>{v.nama}</Link>
        ))}
      </div>
    </div>
  );
}
