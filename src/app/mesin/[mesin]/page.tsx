import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shop from "@/components/Shop";
import { mesin, products, usedMesin } from "@/lib/catalog";

export function generateStaticParams() {
  return [...usedMesin].map((m) => ({ mesin: m }));
}

export async function generateMetadata({ params }: PageProps<"/mesin/[mesin]">): Promise<Metadata> {
  const { mesin: m } = await params;
  const ms = mesin[m];
  if (!ms) return {};
  return {
    title: `${ms.judul} — Surabaya`,
    description: `${ms.judul}: bearing, V-belt, seal dan part lain di CV Mulya Partama, Jl. Kedungdoro 161, Surabaya. Pesan lewat WhatsApp.`,
    alternates: { canonical: `/mesin/${m}` },
  };
}

export default async function MesinPage({ params }: PageProps<"/mesin/[mesin]">) {
  const { mesin: m } = await params;
  const ms = mesin[m];
  if (!ms) notFound();
  return <Shop title={ms.judul} products={products.filter((p) => p.mesin.includes(m))} active={`/mesin/${m}`} />;
}
