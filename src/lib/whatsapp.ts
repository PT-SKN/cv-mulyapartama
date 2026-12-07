import { siteConfig } from "@/config/site";

export function waLink(text?: string) {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const salam = `Halo ${siteConfig.nama}`;
