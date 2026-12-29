import Link from "next/link";
import { IconArrowRight } from "@/components/Icons";
import { ambil } from "@/lib/api";

export const metadata = {
  title: "Layanan",
  description:
    "Daftar layanan, program kerja, dan kegiatan unggulan Pimpinan Ranting Muhammadiyah Cemani.",
};

// Diatur dari kolom "Urutan" di admin: 1-9 = Layanan, 10 ke atas = Program
const BATAS_PROGRAM = 10;

function Daftar({ judul, data }) {
  if (data.length === 0) return null;

  return (
    <section className="section">
      <div className="section-header">
        <h2>{judul}</h2>
      </div>
      <div className="grid">
        {data.map((l) => (
          <Link className="card" key={l.id} href={`/layanan/${l.slug}`}>
            {l.gambar && (
              <div className="card-media">
                <img src={l.gambar} alt={l.nama} />
              </div>
            )}
            <h3>{l.nama}</h3>
            <p>{l.ringkasan || "Lihat detail dan informasi selengkapnya."}</p>
            <span className="card-link-hint">
              Lihat detail
              <IconArrowRight size={15} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default async function Layanan() {
  const semua = await ambil("/api/layanan/");

  return (
    <>
      <header className="page-header">
        <h1>Layanan &amp; Program</h1>
        <p className="page-subtitle">
          Berbagai program dakwah, sosial, pendidikan, dan pelayanan masyarakat.
        </p>
      </header>

      {semua.length > 0 ? (
        <>
          <Daftar
            judul="Layanan"
            data={semua.filter((l) => l.urutan < BATAS_PROGRAM)}
          />
          <Daftar
            judul="Program & Kegiatan"
            data={semua.filter((l) => l.urutan >= BATAS_PROGRAM)}
          />
        </>
      ) : (
        <div className="state-box">
          <p>Belum ada data layanan atau program yang tersedia.</p>
        </div>
      )}
    </>
  );
}