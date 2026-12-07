"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { CartIcon } from "./icons";
import WhatsAppNumber from "./WhatsAppNumber";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/katalog", label: "Katalog" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/kontak", label: "Kontak" },
];

export default function Header() {
  const pathname = usePathname();
  const cart = useCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="bg-gray-900 text-sm text-white">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-3 px-4">
          <span className="hidden text-gray-300 sm:inline">Pesan & tanya stok lewat WhatsApp</span>
          <WhatsAppNumber className="text-white [&_svg]:text-wa" iconClassName="h-4 w-4" />
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-lg font-extrabold text-white">
            MP
          </span>
          <span className="text-lg font-bold leading-tight text-gray-900">
            Mulyapartama
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Menu utama">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-lg px-3 py-2 font-medium ${
                pathname === n.href ? "text-brand" : "text-gray-700 hover:text-brand"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/keranjang"
            className="relative flex h-11 w-11 items-center justify-center rounded-lg text-gray-800 hover:bg-gray-100"
            aria-label={`Keranjang, ${count} barang`}
            onClick={() => setOpen(false)}
          >
            <CartIcon />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-800 hover:bg-gray-100 md:hidden"
            aria-label="Buka menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-gray-200 bg-white md:hidden" aria-label="Menu utama">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block px-4 py-4 text-lg font-medium ${
                pathname === n.href ? "text-brand" : "text-gray-800"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
