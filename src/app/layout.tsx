import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { siteConfig } from "@/config/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Sparepart Traktor & Harvester Yanmar Jawa Timur | CV Mulyapartama",
    template: "%s | CV Mulyapartama",
  },
  description:
    "Jual sparepart traktor Yanmar dan sparepart harvester Yanmar di Jawa Timur. Harga bersaing, stok ready, kirim ke seluruh Jatim. Pesan gampang lewat WhatsApp.",
  keywords: [
    "sparepart traktor Yanmar Jawa Timur",
    "sparepart harvester Yanmar",
    "sparepart combine harvester",
    "sparepart traktor tangan",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.nama,
  },
};

export const viewport: Viewport = {
  themeColor: "#d1121a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-base">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
