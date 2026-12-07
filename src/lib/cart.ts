"use client";

import { useSyncExternalStore } from "react";

export type CartItem = { id: string; qty: number };

const KEY = "mp-cart-v1";
const EMPTY: CartItem[] = [];
let cache: CartItem[] | null = null;
const listeners = new Set<() => void>();

function read(): CartItem[] {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as CartItem[]) : [];
    cache = Array.isArray(parsed) ? parsed.filter((i) => i && i.id && i.qty > 0) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(items: CartItem[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage penuh / mode privat: abaikan */
  }
  listeners.forEach((l) => l());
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

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function addToCart(id: string, qty = 1) {
  const items = read();
  const found = items.find((i) => i.id === id);
  write(
    found
      ? items.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      : [...items, { id, qty }],
  );
}

export function setQty(id: string, qty: number) {
  write(
    qty <= 0
      ? read().filter((i) => i.id !== id)
      : read().map((i) => (i.id === id ? { ...i, qty } : i)),
  );
}

export function clearCart() {
  write([]);
}
