"use client";

import { useSyncExternalStore } from "react";
import type { PartArt } from "./taxonomy";

/** Satu baris pesanan. Data produk disimpan juga, supaya laci tidak perlu memuat seluruh katalog. */
export type OrderItem = {
  slug: string;
  spek: string;
  n: number;
  nama: string;
  kode: string;
  harga: number;
  satuan: string;
  gambar: PartArt;
  foto: string;
  keterangan: string;
};
export type OrderProduct = Omit<OrderItem, "spek" | "n">;

const KEY = "mp-toko-v3";
const EMPTY: OrderItem[] = [];
let cache: OrderItem[] | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.slice(0, max) : "");

function read(): OrderItem[] {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(raw)
      ? raw
          .filter((x) => x && typeof x.slug === "string" && typeof x.nama === "string" && x.n > 0)
          .map((x) => ({
            slug: str(x.slug, 120),
            spek: str(x.spek, 120),
            n: Math.min(999, Math.floor(x.n) || 1),
            nama: str(x.nama),
            kode: str(x.kode, 60),
            harga: Math.max(0, Number(x.harga) || 0),
            satuan: str(x.satuan, 20) || "pcs",
            gambar: (str(x.gambar, 20) || "gasket") as PartArt,
            foto: str(x.foto, 300),
            keterangan: str(x.keterangan),
          }))
      : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(items: OrderItem[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* mode privat / penyimpanan penuh */
  }
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export const useOrder = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function addItem(p: OrderProduct, spek = "") {
  const s = spek.trim().slice(0, 120);
  const items = read();
  const found = items.find((x) => x.slug === p.slug && x.spek === s);
  write(
    found
      ? items.map((x) => (x === found ? { ...x, ...p, n: Math.min(999, x.n + 1) } : x))
      : [...items, { ...p, spek: s, n: 1 }],
  );
}

export function changeQty(index: number, delta: number) {
  const items = [...read()];
  const it = items[index];
  if (!it) return;
  const n = it.n + delta;
  if (n < 1) items.splice(index, 1);
  else items[index] = { ...it, n: Math.min(999, n) };
  write(items);
}

const drawerListeners = new Set<() => void>();
export function openDrawer() {
  drawerListeners.forEach((l) => l());
}
export function onOpenDrawer(cb: () => void) {
  drawerListeners.add(cb);
  return () => {
    drawerListeners.delete(cb);
  };
}
