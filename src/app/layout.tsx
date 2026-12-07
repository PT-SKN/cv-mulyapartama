import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { ArtSprite } from "@/components/art/Art";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import OrderDrawer from "@/components/OrderDrawer";
import { siteConfig } from "@/config/site";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Sparepart mesin industri Surabaya | CV Mulya Partama",
    template: "%s | CV Mulya Partama",
  },
  description:
    "Toko sparepart mesin industri CV Mulya Partama, Jl. Kedungdoro 161, Surabaya. Bearing, V-belt, seal, rantai, part diesel dan penggilingan padi. Pilih part, kirim pesanan lewat WhatsApp.",
  keywords: [
    "sparepart mesin industri Surabaya",
    "toko bearing Surabaya",
    "V-belt Surabaya",
    "oil seal",
    "part penggilingan padi",
    "part mesin diesel",
  ],
  openGraph: { type: "website", locale: "id_ID", siteName: siteConfig.nama },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={archivo.variable}>
      <body>
        <ArtSprite />
        <Header />
        <main>{children}</main>
        <Footer />
        <OrderDrawer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
