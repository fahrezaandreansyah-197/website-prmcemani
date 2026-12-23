import { ambil, formatTanggalWaktu } from "@/lib/api";

export const metadata = {
  title: "Agenda",
  description:
    "Jadwal kegiatan mendatang dan riwayat agenda yang sudah terlaksana di Pimpinan Ranting Muhammadiyah Cemani.",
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

function DaftarAgenda({ items, selesai = false, pesanKosong }) {
  if (items.length === 0) {
    return (
      <div className="state-box">
        <p>{pesanKosong}</p>
      </div>
    );
  }

  return (
    <div className="agenda-list">
      {items.map((a) => {
        const badge = getTanggalBadge(a.waktu_mulai);
        return (
          <article
            className={`agenda-item${selesai ? " is-past" : ""}`}
            key={a.id}
          >
            <div className="agenda-date-badge" aria-hidden="true">
              <span className="agenda-day">{badge.day}</span>
              <span className="agenda-month">{badge.month}</span>
            </div>
            <div className="agenda-body">
              <h3>{a.nama_kegiatan}</h3>
              <p className="agenda-meta">{formatTanggalWaktu(a.waktu_mulai)}</p>
              <p className="agenda-meta">Lokasi: {a.tempat}</p>
              {a.keterangan && <p className="agenda-note">{a.keterangan}</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default async function Agenda() {
  const [akanDatang, selesai] = await Promise.all([
    ambil("/api/agenda/?waktu=akan-datang"),
    ambil("/api/agenda/?waktu=selesai"),
  ]);

  return (
    <>
      <header className="page-header">
        <h1>Agenda Kegiatan</h1>
        <p className="page-subtitle">
          Jadwal kegiatan yang akan datang serta arsip kegiatan yang telah terlaksana.
        </p>
      </header>

      <section className="section" style={{ marginTop: 0 }}>
        <div className="section-header">
          <h2>Agenda Mendatang</h2>
        </div>
        <DaftarAgenda
          items={akanDatang}
          pesanKosong="Belum ada agenda kegiatan yang akan datang."
        />
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Agenda Selesai</h2>
        </div>
        <DaftarAgenda
          items={selesai}
          selesai
          pesanKosong="Belum ada riwayat agenda yang telah terlaksana."
        />
      </section>
    </>
  );
}
