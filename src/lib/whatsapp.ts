import { siteConfig } from "@/config/site";
import { formatRupiah } from "./format";

export type OrderLine = {
  nama: string;
  kode: string;
  harga: number;
  qty: number;
};

export function waLink(text: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function orderMessage(lines: OrderLine[]) {
  const total = lines.reduce((s, l) => s + l.harga * l.qty, 0);
  const items = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.nama}\n   Kode: ${l.kode}\n   ${l.qty} x ${formatRupiah(l.harga)} = ${formatRupiah(l.harga * l.qty)}`,
    )
    .join("\n");

  return [
    `Halo ${siteConfig.nama}, saya mau pesan:`,
    "",
    items,
    "",
    `*Total: ${formatRupiah(total)}*`,
    "(belum termasuk ongkir)",
    "",
    "Nama: ",
    "Alamat pengiriman: ",
    "",
    "Mohon info ketersediaan dan ongkirnya. Terima kasih.",
  ].join("\n");
}

export const generalMessage = `Halo ${siteConfig.nama}, saya mau tanya sparepart.`;
