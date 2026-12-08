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

  // LOGO TOKO: taruh file di folder public/brand/ lalu isi path-nya, mis. "/brand/logo.png".
  // Kosong ("") = pakai logo huruf "MP" bawaan.
  logo: "/brand/logo-mark.png",

  // BANNER BERANDA (seperti banner toko di Shopee). Taruh gambar 1200x400 di public/brand/
  // lalu daftarkan di sini, mis. ["/brand/banner-1.jpg", "/brand/banner-2.jpg"].
  // Kosong ([]) = pakai banner bawaan.
  banners: [] as string[],

  url: "https://cvmulyapartama.com",
} as const;
