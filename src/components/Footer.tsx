import Link from "next/link";
import { siteConfig } from "@/config/site";
import WhatsAppNumber from "./WhatsAppNumber";

export default function Footer() {
  return (
    <footer className="mt-16 border-t pb-20 border-gray-200 bg-gray-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-gray-900">{siteConfig.nama}</p>
          <p className="mt-2 text-gray-600">
            Sparepart traktor dan combine harvester untuk petani se-Jawa Timur.
          </p>
        </div>
        <div>
          <p className="font-semibold text-gray-900">Menu</p>
          <ul className="mt-2 space-y-2 text-gray-600">
            <li><Link href="/katalog" className="hover:text-brand">Katalog Produk</Link></li>
            <li><Link href="/tentang" className="hover:text-brand">Tentang Kami</Link></li>
            <li><Link href="/kontak" className="hover:text-brand">Kontak</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-gray-900">Hubungi</p>
          <WhatsAppNumber className="mt-2 text-gray-900" />
          <p className="mt-1 text-gray-600">{siteConfig.alamat}</p>
        </div>
      </div>
      <p className="border-t border-gray-200 px-4 py-4 text-center text-sm text-gray-500">
        © {siteConfig.nama}. Semua merek dagang milik pemiliknya masing-masing.
      </p>
    </footer>
  );
}
