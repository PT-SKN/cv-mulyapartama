"use client";

import { useState } from "react";
import { addItem, openDrawer, type OrderProduct } from "@/lib/order";

export default function AddToOrder({ product, spekDiminta }: { product: OrderProduct; spekDiminta: string }) {
  const [spek, setSpek] = useState("");
  return (
    <>
      {spekDiminta && (
        <label className="fld">
          {spekDiminta}
          <small>Isi supaya part yang kami siapkan pas. Boleh dikosongkan kalau belum tahu.</small>
          <input value={spek} onChange={(e) => setSpek(e.target.value)} maxLength={120} autoComplete="off" />
        </label>
      )}
      <button
        type="button"
        className="btn yel"
        style={{ width: "100%" }}
        onClick={() => {
          addItem(product, spek);
          setSpek("");
          openDrawer();
        }}
      >
        Tambah ke pesanan
      </button>
    </>
  );
}
