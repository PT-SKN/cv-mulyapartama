"use client";

import Image from "next/image";
import { useState } from "react";
import { Art } from "./art/Art";
import type { Product } from "@/lib/taxonomy";

/** Foto produk (dari Shopee) bila ada; kalau tidak ada atau gagal dimuat, pakai gambar SVG. */
export default function Pic({
  p,
  sizes = "(min-width: 1024px) 30vw, 50vw",
  preload = false,
}: {
  p: Pick<Product, "foto" | "gambar" | "nama">;
  sizes?: string;
  preload?: boolean;
}) {
  const [gagal, setGagal] = useState(false);
  const pakaiFoto = Boolean(p.foto) && !gagal;
  return (
    <div className={pakaiFoto ? "pic foto" : "pic"}>
      {pakaiFoto ? (
        <Image src={p.foto} alt={p.nama} fill sizes={sizes} preload={preload} onError={() => setGagal(true)} />
      ) : (
        <Art name={p.gambar} />
      )}
    </div>
  );
}
