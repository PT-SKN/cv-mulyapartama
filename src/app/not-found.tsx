import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w sec" style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: "clamp(36px,5vw,64px)" }}>Halaman tidak ditemukan</h1>
      <p style={{ margin: "16px auto 24px", color: "var(--mut)" }}>Mungkin part-nya sudah pindah atau link-nya salah.</p>
      <Link className="btn yel" href="/katalog">
        Lihat semua part
      </Link>
    </div>
  );
}
