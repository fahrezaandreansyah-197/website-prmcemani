import Link from "next/link";
import {
  IconArrowRight,
  IconBuilding,
  IconCalendar,
  IconClock,
  IconMapPin,
} from "@/components/Icons";
import { ambil, formatTanggal, formatTanggalWaktu } from "@/lib/api";

export const metadata = {
  title: { absolute: "PRM Cemani" },
  description:
    "Beranda Website Pimpinan Ranting Muhammadiyah Cemani — profil organisasi, layanan, berita terbaru, dan agenda kegiatan.",
};

function getTanggalBadge(iso) {
  const date = new Date(iso);
  const day = new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(date);
  const month = new Intl.DateTimeFormat("id-ID", {
    month: "short",
    timeZone: "Asia/Jakarta",
  }).format(date);
  return { day, month };
}

export default async function Beranda() {
  const [profil, layanan, berita, agenda] = await Promise.all([
    ambil("/api/profil/"),
    ambil("/api/layanan/"),
    ambil("/api/berita/"),
    ambil("/api/agenda/?waktu=akan-datang"),
  ]);

  const statistik = [1, 2, 3]
    .map((n) => ({
      nilai: profil[`angka_${n}_nilai`],
      label: profil[`angka_${n}_label`],
    }))
    .filter((item) => item.nilai || item.label);

  return (
    <>
      <section className={`hero${profil.gambar_hero ? " has-media" : ""}`}>
        <div>
          {profil.organisasi_induk && (
            <span className="eyebrow eyebrow-hero">
              <IconBuilding size={14} />
              {profil.organisasi_induk}
            </span>
          )}
          <h1>{profil.nama}</h1>
          {profil.tagline && <p className="hero-tagline">{profil.tagline}</p>}
          <div className="hero-actions">
            <Link href="/profil" className="btn btn-gold">
              Lihat Profil
              <IconArrowRight size={16} />
            </Link>
            <Link href="/layanan" className="btn btn-hero-outline">
              Program &amp; Layanan
            </Link>
          </div>
        </div>
        {profil.gambar_hero && (
          <div className="hero-media">
            <div className="hero-media-card">
              <img src={profil.gambar_hero} alt={profil.nama} />
            </div>
          </div>
        )}
      </section>

      {statistik.length > 0 && (
        <section className="stats-grid" aria-label="Angka penting organisasi">
          {statistik.map((item, idx) => (
            <div className="stat-card" key={idx}>
              <p className="stat-value">{item.nilai || "—"}</p>
              <p className="stat-label">{item.label}</p>
            </div>
          ))}
        </section>
      )}

      <section className="section">
        <div className="section-header">
          <h2>Layanan &amp; Program</h2>
          <Link href="/layanan" className="section-more">
            Lihat semua
            <IconArrowRight size={16} />
          </Link>
        </div>
        {layanan.length > 0 ? (
          <div className="grid">
            {layanan.slice(0, 3).map((l) => (
              <Link className="card" key={l.id} href={`/layanan/${l.slug}`}>
                {l.gambar && (
                  <div className="card-media">
                    <img src={l.gambar} alt={l.nama} />
                  </div>
                )}
                <h3>{l.nama}</h3>
                <p>{l.ringkasan}</p>
                <span className="card-link-hint">
                  Selengkapnya
                  <IconArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="state-box">
            <p>Belum ada data layanan atau program yang ditampilkan.</p>
          </div>
        )}
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Berita Terbaru</h2>
          <Link href="/berita" className="section-more">
            Semua berita
            <IconArrowRight size={16} />
          </Link>
        </div>
        {berita.results.length > 0 ? (
          <div className="grid">
            {berita.results.slice(0, 3).map((b) => (
              <Link className="card" key={b.id} href={`/berita/${b.slug}`}>
                {b.gambar_sampul && (
                  <div className="card-media">
                    <img src={b.gambar_sampul} alt={b.judul} />
                  </div>
                )}
                <span className="card-meta">
                  <IconCalendar size={14} />
                  {formatTanggal(b.tanggal_terbit)}
                </span>
                <h3>{b.judul}</h3>
                <p>{b.ringkasan}</p>
                <span className="card-link-hint">
                  Baca selengkapnya
                  <IconArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="state-box">
            <p>Belum ada berita yang diterbitkan.</p>
          </div>
        )}
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Agenda Mendatang</h2>
          <Link href="/agenda" className="section-more">
            Semua agenda
            <IconArrowRight size={16} />
          </Link>
        </div>
        {agenda.length > 0 ? (
          <div className="agenda-list">
            {agenda.slice(0, 3).map((a) => {
              const badge = getTanggalBadge(a.waktu_mulai);
              return (
                <article className="agenda-item" key={a.id}>
                  <div className="agenda-date-badge" aria-hidden="true">
                    <span className="agenda-month">{badge.month}</span>
                    <span className="agenda-day">{badge.day}</span>
                  </div>
                  <div className="agenda-body">
                    <h3>{a.nama_kegiatan}</h3>
                    <div className="agenda-meta-row">
                      <p className="agenda-meta">
                        <IconClock size={14} />
                        <span>{formatTanggalWaktu(a.waktu_mulai)}</span>
                      </p>
                      <p className="agenda-meta">
                        <IconMapPin size={14} />
                        <span>{a.tempat}</span>
                      </p>
                    </div>
                    {a.keterangan && <p className="agenda-note">{a.keterangan}</p>}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="state-box">
            <p>Belum ada agenda mendatang dalam waktu dekat.</p>
          </div>
        )}
      </section>
    </>
  );
}
