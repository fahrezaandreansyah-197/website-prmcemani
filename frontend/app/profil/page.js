import { IconBuilding } from "@/components/Icons";
import { ambil } from "@/lib/api";

export const metadata = {
  title: "Profil",
  description:
    "Profil lengkap, sejarah, visi, misi, dan susunan pengurus Pimpinan Ranting Muhammadiyah Cemani.",
};

function pisahParagraf(teks) {
  return (teks || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function getInisial(nama) {
  return (nama || "?")
    .replace(/\[CONTOH\]\s*/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((kata) => kata[0]?.toUpperCase() || "")
    .join("");
}

export default async function Profil() {
  const [profil, pengurus] = await Promise.all([
    ambil("/api/profil/"),
    ambil("/api/pengurus/"),
  ]);

  const daftarMisi = (profil.misi || "")
    .split("\n")
    .map((baris) => baris.trim())
    .filter(Boolean);

  return (
    <>
      <header className="page-header">
        <span className="eyebrow">
          <IconBuilding size={14} />
          {profil.organisasi_induk || "Profil Organisasi"}
        </span>
        <h1>Profil {profil.nama}</h1>
        {profil.tagline && <p className="page-subtitle">{profil.tagline}</p>}
      </header>

      <div className="profil-grid">
        <section className="content-panel">
          <h2>Tentang</h2>
          {profil.tentang ? (
            pisahParagraf(profil.tentang).map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <p>Belum tersedia.</p>
          )}
        </section>

        <section className="content-panel">
          <h2>Sejarah</h2>
          {profil.sejarah ? (
            pisahParagraf(profil.sejarah).map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <p>Belum tersedia.</p>
          )}
        </section>

        <section className="content-panel">
          <h2>Visi</h2>
          <p>{profil.visi || "Belum tersedia."}</p>
        </section>

        <section className="content-panel">
          <h2>Misi</h2>
          {daftarMisi.length > 0 ? (
            <ol className="misi-list">
              {daftarMisi.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
          ) : (
            <p>Belum tersedia.</p>
          )}
        </section>
      </div>

      <section className="section">
        <div className="section-header">
          <h2>Susunan Pengurus</h2>
        </div>

        {pengurus.length > 0 ? (
          <div className="grid grid-4">
            {pengurus.map((p) => (
              <article className="card pengurus-card" key={p.id}>
                {p.foto ? (
                  <img
                    src={p.foto}
                    alt={p.nama}
                    className="pengurus-avatar"
                  />
                ) : (
                  <div className="pengurus-avatar" aria-hidden="true">
                    {getInisial(p.nama)}
                  </div>
                )}
                <h3>{p.nama}</h3>
                <p className="pengurus-jabatan">{p.jabatan}</p>
                {p.periode && (
                  <p className="pengurus-periode">Periode {p.periode}</p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="state-box">
            <p>Data susunan pengurus belum tersedia.</p>
          </div>
        )}
      </section>
    </>
  );
}
