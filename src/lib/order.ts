"use client";

import { useSyncExternalStore } from "react";
import { getProduct } from "./catalog";

export type OrderItem = { slug: string; spek: string; n: number };

const KEY = "mp-toko-v2";
const EMPTY: OrderItem[] = [];
let cache: OrderItem[] | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function read(): OrderItem[] {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(raw)
      ? raw
          .filter((x) => x && typeof x.slug === "string" && getProduct(x.slug) && x.n > 0)
          .map((x) => ({ slug: x.slug, spek: String(x.spek || "").slice(0, 120), n: Math.min(999, Math.floor(x.n) || 1) }))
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

export function addItem(slug: string, spek = "") {
  const s = spek.trim().slice(0, 120);
  const items = read();
  const found = items.find((x) => x.slug === slug && x.spek === s);
  write(found ? items.map((x) => (x === found ? { ...x, n: x.n + 1 } : x)) : [...items, { slug, spek: s, n: 1 }]);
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

// Laci pesanan: dibuka dari tombol header atau setelah tambah barang.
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
