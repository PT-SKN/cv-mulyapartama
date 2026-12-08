/**
 * PENGATURAN UTAMA WEBSITE
 * Nomor WhatsApp cukup diganti di sini; semua tombol ikut berubah.
 */
export const siteConfig = {
  nama: "CV Mulya Partama",
  namaPendek: "Mulya Partama",

  // Format internasional tanpa + dan spasi. 0813-3002-3303 -> "6281330023303"
  whatsapp: "6281330023303",
  whatsappTampil: "0813-3002-3303",

  alamat: "Jl. Kedungdoro 161, Surabaya",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Jl.+Kedungdoro+161+Surabaya",
  mapsEmbedUrl: "https://www.google.com/maps?q=Jl.+Kedungdoro+161+Surabaya&output=embed",

  // Link toko marketplace. Kosongkan ("") untuk menyembunyikan tombolnya.
  // Contoh: "https://shopee.co.id/namatoko", "https://www.tokopedia.com/namatoko"
  shopee: "https://shopee.co.id/cv.mulyapartama",
  tokopedia: "https://tk.tokopedia.com/ZSsKdF7D1/",

  // true = tampilkan catatan "Katalog contoh" (ubah ke false setelah data produk asli diisi)
  katalogContoh: false,

  url: "https://cvmulyapartama.com",
} as const;
