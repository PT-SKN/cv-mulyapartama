import Image from "next/image";
import { siteConfig } from "@/config/site";

/** Logo toko: gambar dari siteConfig.logo, atau monogram "MP" bila belum ada. */
export function LogoMark({ size = 40 }: { size?: number }) {
  if (siteConfig.logo) {
    return <Image src={siteConfig.logo} alt="" width={size} height={size} className="mark-img" />;
  }
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#1453c4" />
      <circle cx="24" cy="24" r="17" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="4 3.2" />
      <text x="24" y="30.5" textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff" fontFamily="inherit">
        MP
      </text>
    </svg>
  );
}
