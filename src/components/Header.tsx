"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { openDrawer, useOrder } from "@/lib/order";
import { waLink, salam } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import SearchBox from "./SearchBox";
import { LogoMark } from "./Logo";

const nav = [
  { href: "/katalog", label: "Semua part" },
  { href: "/mesin/diesel", label: "Mesin diesel" },
  { href: "/mesin/traktor", label: "Traktor" },
  { href: "/mesin/penggilingan-padi", label: "Penggilingan padi" },
  { href: "/mesin/outboard", label: "Outboard" },
  { href: "/mesin/generator", label: "Generator" },
];

export default function Header() {
  const pathname = usePathname();
  const order = useOrder();

  return (
    <>
      <div className="util w">
        <span className="addr">{siteConfig.alamat}</span>
        <div>
          <Link className="lnk" href="/#cara">Cara pilih part</Link>
          <Link className="lnk" href="/kontak">Lokasi toko</Link>
          <a href={waLink(`${salam}, saya mau tanya part.`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-4 w-4" />
            {siteConfig.whatsappTampil}
          </a>
        </div>
      </div>
      <header className="bar w">
        <Link className="logo" href="/">
          <LogoMark size={40} />
          {siteConfig.namaPendek}
        </Link>
        <nav aria-label="Utama">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <SearchBox />
        <button type="button" className="open" aria-haspopup="dialog" onClick={openDrawer}>
          Pesanan<b aria-label={`${order.length} jenis part`}>{order.length}</b>
        </button>
      </header>
    </>
  );
}
