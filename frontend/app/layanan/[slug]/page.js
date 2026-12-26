import Link from "next/link";
import { IconArrowLeft } from "@/components/Icons";
import { ambil } from "@/lib/api";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const layanan = await ambil(`/api/layanan/${encodeURIComponent(slug)}/`);
  return {
    title: layanan.nama,
    description:
      layanan.ringkasan || `Detail layanan dan program ${layanan.nama}.`,
  };
}

function pisahParagraf(teks) {
  return (teks || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export default async function DetailLayanan({ params }) {
  const { slug } = await params;
  const layanan = await ambil(`/api/layanan/${encodeURIComponent(slug)}/`);
  const paragraf = pisahParagraf(layanan.deskripsi);

  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Beranda</Link>
        <span>/</span>
        <Link href="/layanan">Layanan</Link>
        <span>/</span>
        <span>{layanan.nama}</span>
      </nav>

      <article className="detail-article">
        <h1>{layanan.nama}</h1>
        {layanan.ringkasan && (
          <p className="detail-summary">{layanan.ringkasan}</p>
        )}
        {layanan.gambar && (
          <img
            src={layanan.gambar}
            alt={layanan.nama}
            className="detail-cover"
          />
        )}
        <div className="detail-body">
          {paragraf.length > 0 ? (
            paragraf.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <p>Informasi lengkap layanan belum tersedia.</p>
          )}
        </div>
      </article>

      <div className="section">
        <Link href="/layanan" className="btn btn-secondary">
          <IconArrowLeft size={16} />
          Kembali ke Daftar Layanan
        </Link>
      </div>
    </>
  );
}
