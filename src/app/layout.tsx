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
    default: "Sparepart Yanmar, mesin diesel & penggilingan padi Surabaya | CV Mulya Partama",
    template: "%s | CV Mulya Partama",
  },
  description:
    "Toko sparepart CV Mulya Partama, Jl. Kedungdoro 161, Surabaya. Part Yanmar untuk mesin diesel, traktor dan rice transplanter, rubber roll penggilingan padi, part outboard Mercury dan generator Yamaha. Pesan lewat WhatsApp, Shopee atau Tokopedia.",
  keywords: [
    "sparepart Yanmar Surabaya",
    "part mesin diesel Yanmar TF",
    "rubber roll penggilingan padi",
    "sparepart outboard Mercury",
    "sparepart generator Yamaha",
    "sparepart traktor Yanmar",
  ],
  openGraph: { type: "website", locale: "id_ID", siteName: siteConfig.nama, images: ["/brand/logo.png"] },
};

export const viewport: Viewport = { themeColor: "#0a72b5" };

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
