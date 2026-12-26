import Link from "next/link";
import { IconArrowRight } from "@/components/Icons";
import { ambil } from "@/lib/api";

export const metadata = {
  title: "Layanan",
  description:
    "Daftar layanan, program kerja, dan kegiatan unggulan Pimpinan Ranting Muhammadiyah Cemani.",
};

export default async function Layanan() {
  const layanan = await ambil("/api/layanan/");

  return (
    <>
      <header className="page-header">
        <h1>Layanan &amp; Program</h1>
        <p className="page-subtitle">
          Berbagai program dakwah, sosial, pendidikan, dan pelayanan masyarakat.
        </p>
      </header>

      {layanan.length > 0 ? (
        <div className="grid">
          {layanan.map((l) => (
            <Link className="card" key={l.id} href={`/layanan/${l.slug}`}>
              {l.gambar && (
                <div className="card-media">
                  <img src={l.gambar} alt={l.nama} />
                </div>
              )}
              <h3>{l.nama}</h3>
              <p>{l.ringkasan || "Lihat detail layanan dan informasi selengkapnya."}</p>
              <span className="card-link-hint">
                Lihat detail
                <IconArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="state-box">
          <p>Belum ada data layanan atau program yang tersedia.</p>
        </div>
      )}
    </>
  );
}
