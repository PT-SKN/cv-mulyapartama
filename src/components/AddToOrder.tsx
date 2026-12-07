"use client";

import { useState } from "react";
import { addItem, openDrawer } from "@/lib/order";

export default function AddToOrder({ slug, spekDiminta }: { slug: string; spekDiminta: string }) {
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
          addItem(slug, spek);
          setSpek("");
          openDrawer();
        }}
      >
        Tambah ke pesanan
      </button>
    </>
  );
}
