"use client";

import { useSyncExternalStore } from "react";

// Kata kunci pencarian, disinkronkan dengan ?q= di URL katalog.
let q = "";
const listeners = new Set<() => void>();

export function setQuery(v: string) {
  q = v;
  listeners.forEach((l) => l());
}

export function useQuery() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => q,
    () => "",
  );
}
