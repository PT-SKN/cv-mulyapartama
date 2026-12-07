import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "CV Mulyapartama, distributor sparepart traktor dan harvester Yanmar di Jawa Timur. Melayani petani, bengkel, dan jasa panen se-Jatim.",
  alternates: { canonical: "/tentang" },
};

const area = [
  "Surabaya", "Sidoarjo", "Gresik", "Mojokerto", "Jombang", "Lamongan", "Tuban", "Bojonegoro",
  "Ngawi", "Madiun", "Magetan", "Ponorogo", "Nganjuk", "Kediri", "Tulungagung", "Blitar",
  "Malang", "Pasuruan", "Probolinggo", "Lumajang", "Jember", "Banyuwangi", "Bondowoso", "Situbondo", "Madura",
];

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-gray-900">Tentang {siteConfig.nama}</h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-700">
        <p>
          {siteConfig.nama} adalah distributor sparepart traktor dan combine harvester Yanmar untuk
          wilayah Jawa Timur. Kami menyediakan part yang paling sering dibutuhkan di sawah: filter,
          v-belt, bearing, pisau potong, sampai part mesin.
        </p>
        <p>
          Pelanggan kami adalah petani, kelompok tani, bengkel alsintan, dan jasa panen. Kami tahu
          alat yang mogok saat musim tanam atau panen itu rugi besar. Karena itu kami jaga stok tetap
          ready dan pengiriman secepat mungkin.
        </p>
        <p>
          Belum yakin part mana yang cocok? Kirim foto part lama atau sebut model mesinnya lewat
          WhatsApp. Tim kami bantu carikan.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-gray-900">Area layanan</h2>
      <p className="mt-2 text-gray-600">Kami kirim ke seluruh kota dan kabupaten di Jawa Timur, antara lain:</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {area.map((a) => (
          <li key={a} className="rounded-full bg-gray-100 px-4 py-2 text-gray-800">{a}</li>
        ))}
      </ul>

      <Link
        href="/katalog"
        className="mt-10 inline-flex min-h-12 items-center rounded-xl bg-brand px-6 font-semibold text-white hover:bg-brand-dark"
      >
        Lihat Katalog
      </Link>
    </div>
  );
}
