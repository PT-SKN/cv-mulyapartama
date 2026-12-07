/**
 * PENGATURAN UTAMA WEBSITE
 * Ganti data di bawah ini sesuai data asli CV Mulyapartama.
 */
export const siteConfig = {
  nama: "CV Mulyapartama",

  // Nomor WhatsApp: format internasional TANPA tanda + dan TANPA spasi.
  // Contoh: 0812-3456-7890  ->  "6281234567890"
  // PERHATIAN: nomor di bawah ini PALSU (contoh). Wajib diganti sebelum online.
  whatsapp: "6280000000000",
  whatsappTampil: "0800-0000-0000 (contoh)",

  alamat: "Jl. Contoh Raya No. 1, Kota Contoh, Jawa Timur",
  jamOperasional: [
    { hari: "Senin – Sabtu", jam: "08.00 – 17.00" },
    { hari: "Minggu & tanggal merah", jam: "Tutup (chat WA tetap dibalas)" },
  ],

  // Link Google Maps. Buka lokasi di Google Maps > Bagikan > Sematkan peta,
  // lalu salin isi src="..." ke sini.
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Surabaya,+Jawa+Timur&output=embed",
  mapsLink: "https://maps.google.com/?q=Surabaya,+Jawa+Timur",

  // Ganti dengan domain asli setelah deploy (dipakai untuk SEO).
  url: "https://cv-mulyapartama.vercel.app",
} as const;
