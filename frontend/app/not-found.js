import Link from "next/link";

export const metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang Anda cari tidak tersedia.",
};

export default function NotFound() {
  return (
    <div className="state-box">
      <span className="eyebrow eyebrow-light">404</span>
      <h1>Halaman Tidak Ditemukan</h1>
      <p>Maaf, alamat yang Anda tuju tidak tersedia atau sudah dipindahkan.</p>
      <Link href="/" className="btn btn-primary">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
