"use client";

import { useEffect, useRef, useState } from "react";
import { formatHarga } from "@/lib/taxonomy";
import { changeQty, onOpenDrawer, useOrder } from "@/lib/order";
import { salam, waLink } from "@/lib/whatsapp";
import Pic from "./Pic";

export default function OrderDrawer() {
  const ref = useRef<HTMLDialogElement>(null);
  const order = useOrder();
  const [nama, setNama] = useState("");
  const [kota, setKota] = useState("");
  const [catatan, setCatatan] = useState("");

  useEffect(() => onOpenDrawer(() => ref.current?.showModal()), []);

  const lines = order.map((x) => ({ ...x, p: x }));
  const semuaBerharga = lines.length > 0 && lines.every((x) => x.p.harga > 0);
  const total = lines.reduce((t, x) => t + x.n * x.p.harga, 0);

  const pesan =
    `${salam}, saya mau pesan` +
    (lines.length
      ? ":\n" +
        lines
          .map(
            (x) =>
              `- ${x.p.nama}${x.p.kode && !x.p.nama.includes(x.p.kode) ? ` [${x.p.kode}]` : ""}${x.spek ? ` (${x.spek})` : ""}, ${x.n} ${x.p.satuan}${x.p.harga > 0 ? ` @ ${formatHarga(x.p.harga)}` : ""}`,
          )
          .join("\n")
      : " sparepart.") +
    (semuaBerharga ? `\nTotal: ${formatHarga(total)} (belum ongkir)` : "") +
    (nama.trim() ? `\nNama: ${nama.trim()}` : "") +
    (kota.trim() ? `\nKirim ke: ${kota.trim()}` : "") +
    (catatan.trim() ? `\nCatatan: ${catatan.trim()}` : "") +
    "\nMohon info stok, harga dan ongkir.";

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="dlg-title"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="dr">
        <div className="hd">
          <h2 id="dlg-title">Pesanan Anda</h2>
          <div>
            <button type="button" aria-label="Tutup" onClick={() => ref.current?.close()}>
              ×
            </button>
          </div>
        </div>
        {lines.length === 0 && <p>Belum ada part. Pilih dari katalog, atau tulis kebutuhan Anda di catatan.</p>}
        <ul className="cart">
          {lines.map((x, j) => (
            <li key={`${x.slug}|${x.spek}`}>
              <Pic p={x.p} sizes="72px" />
              <div>
                <b>{x.p.nama}</b>
                <small>{x.spek || x.p.keterangan}</small>
                <small>{formatHarga(x.p.harga)}</small>
              </div>
              <div className="qty">
                <button type="button" aria-label={`Kurangi ${x.p.nama}`} onClick={() => changeQty(j, -1)}>
                  −
                </button>
                <span aria-live="polite">{x.n}</span>
                <button type="button" aria-label={`Tambah ${x.p.nama}`} onClick={() => changeQty(j, 1)}>
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
        {semuaBerharga && (
          <p style={{ fontWeight: 700, margin: "14px 0" }}>Total {formatHarga(total)}, belum ongkir</p>
        )}
        <label className="fld">
          Nama atau perusahaan
          <input value={nama} onChange={(e) => setNama(e.target.value)} maxLength={80} autoComplete="organization" />
        </label>
        <label className="fld">
          Kota pengiriman, atau ambil di toko
          <input value={kota} onChange={(e) => setKota(e.target.value)} maxLength={80} autoComplete="off" />
        </label>
        <label className="fld">
          Catatan
          <input value={catatan} onChange={(e) => setCatatan(e.target.value)} maxLength={300} autoComplete="off" />
        </label>
        <a className="btn yel" href={waLink(pesan)} target="_blank" rel="noopener noreferrer">
          Kirim pesanan ke WhatsApp
        </a>
        <p className="note">Belum ada pembayaran di sini. Kami balas dengan stok, harga dan ongkir.</p>
      </div>
    </dialog>
  );
}
