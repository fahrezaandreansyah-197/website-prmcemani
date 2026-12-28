import Link from "next/link";
import { IconArrowRight, IconCalendar } from "@/components/Icons";
import { ambil, formatTanggal } from "@/lib/api";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const berita = await ambil(`/api/berita/${encodeURIComponent(slug)}/`);
  return {
    title: berita.judul,
    description: berita.ringkasan || `Baca berita lengkap: ${berita.judul}.`,
  };
}

function pisahParagraf(teks) {
  return (teks || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export default async function DetailBerita({ params }) {
  const { slug } = await params;
  const berita = await ambil(`/api/berita/${encodeURIComponent(slug)}/`);

  let beritaLain = [];
  try {
    const daftar = await ambil("/api/berita/");
    beritaLain = (daftar.results || [])
      .filter((item) => item.slug !== berita.slug)
      .slice(0, 3);
  } catch (e) {
    console.error("Gagal memuat berita lainnya:", e);
  }

  const paragraf = pisahParagraf(berita.isi);

  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Beranda</Link>
        <span>/</span>
        <Link href="/berita">Berita</Link>
        <span>/</span>
        <span>{berita.judul}</span>
      </nav>

      <article className="detail-article">
        <span className="card-meta">
          <IconCalendar size={14} />
          {formatTanggal(berita.tanggal_terbit)}
        </span>
        <h1>{berita.judul}</h1>
        {berita.ringkasan && (
          <p className="detail-summary">{berita.ringkasan}</p>
        )}
        {berita.gambar_sampul && (
          <img
            src={berita.gambar_sampul}
            alt={berita.judul}
            className="detail-cover"
          />
        )}
        <div className="detail-body">
          {paragraf.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>

      {beritaLain.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2>Berita Lainnya</h2>
            <Link href="/berita" className="section-more">
              Lihat semua
              <IconArrowRight size={16} />
            </Link>
          </div>
          <div className="grid">
            {beritaLain.map((item) => (
              <Link className="card" key={item.id} href={`/berita/${item.slug}`}>
                {item.gambar_sampul && (
                  <div className="card-media">
                    <img src={item.gambar_sampul} alt={item.judul} />
                  </div>
                )}
                <span className="card-meta">
                  <IconCalendar size={14} />
                  {formatTanggal(item.tanggal_terbit)}
                </span>
                <h3>{item.judul}</h3>
                <p>{item.ringkasan}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
