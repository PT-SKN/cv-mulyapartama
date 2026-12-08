"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { setQuery, useQuery } from "@/lib/search-query";

const isCatalog = (p: string) => p === "/katalog" || p.startsWith("/katalog/") || p.startsWith("/mesin/");

export default function SearchBox() {
  const q = useQuery();
  const pathname = usePathname();
  const router = useRouter();

  // Ambil ?q= dari URL setiap pindah halaman (link biasa tidak membawa q, jadi pencarian ikut bersih).
  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get("q") ?? "");
  }, [pathname]);

  function update(v: string) {
    setQuery(v);
    if (isCatalog(pathname)) {
      const url = new URL(window.location.href);
      if (v.trim()) url.searchParams.set("q", v);
      else url.searchParams.delete("q");
      window.history.replaceState(window.history.state, "", url);
    } else if (v.trim()) {
      router.push(`/katalog?q=${encodeURIComponent(v)}`);
    }
  }

  return (
    <form
      role="search"
      action="/katalog"
      onSubmit={(e) => {
        e.preventDefault();
        if (!isCatalog(pathname)) router.push(`/katalog?q=${encodeURIComponent(q)}`);
        (e.currentTarget.elements.namedItem("q") as HTMLInputElement | null)?.blur();
      }}
    >
      <input
        className="q"
        name="q"
        type="search"
        aria-label="Cari part"
        placeholder="Cari nama atau nomor part…"
        autoComplete="off"
        enterKeyHint="search"
        maxLength={80}
        value={q}
        onChange={(e) => update(e.target.value)}
      />
    </form>
  );
}
