import Image from "next/image";
import { Art } from "./art/Art";
import type { Product } from "@/lib/taxonomy";

/** Foto asli bila ada (kolom "foto" di products.json), kalau tidak pakai gambar SVG. */
export default function Pic({
  p,
  sizes = "(min-width: 1024px) 30vw, 50vw",
  preload = false,
}: {
  p: Pick<Product, "foto" | "gambar" | "nama">;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <div className="pic">
      {p.foto ? (
        <Image src={p.foto} alt={p.nama} fill sizes={sizes} preload={preload} />
      ) : (
        <Art name={p.gambar} />
      )}
    </div>
  );
}
