import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold text-gray-900">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-gray-600">Mungkin produknya sudah tidak ada atau link-nya salah.</p>
      <Link href="/katalog" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-brand px-6 font-semibold text-white">
        Ke Katalog
      </Link>
    </div>
  );
}
