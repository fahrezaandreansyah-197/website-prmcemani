import gaya from "./footer.module.css";

export default function Footer({ profil, tautan }) {
  const kontak = [profil.telepon, profil.email].filter(Boolean).join(" · ");
  // Peta hanya muncul kalau alamat sudah diisi di Profil
  const peta =
    profil.alamat &&
    `https://maps.google.com/maps?q=${encodeURIComponent(profil.alamat)}&output=embed`;

  return (
    <footer className={gaya.footer}>
      <div className={`container ${gaya.isi}`}>
        <div>
          <div className={gaya.merek}>
            <img src="/logo.svg" alt="Logo Muhammadiyah" width={40} height={40} />
            <strong>{profil.nama}</strong>
          </div>
          {profil.alamat && <p>{profil.alamat}</p>}
          {kontak && <p>{kontak}</p>}
          {profil.jam_layanan && <p>{profil.jam_layanan}</p>}
          {peta && (
            <>
              <h2>Lokasi Sekretariat</h2>
              <iframe
                className={gaya.peta}
                src={peta}
                title="Peta lokasi sekretariat"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </>
          )}
        </div>

        <div>
          <h2>Tautan Terkait</h2>
          {tautan.length > 0 ? (
            <ul>
              {tautan.map((t) => (
                <li key={t.id}>
                  <a href={t.url} target="_blank" rel="noopener noreferrer">
                    {t.nama}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>Belum ada tautan terkait.</p>
          )}

          <h2>Informasi</h2>
          <p>
            Website ini memperkenalkan profil, kegiatan, dan kabar{" "}
            {profil.nama}.
          </p>
        </div>
      </div>

      <div className={`container ${gaya.bawah}`}>
        <p>
          Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis
          Framework, bukan website resmi {profil.nama}.
        </p>
        <p>
          Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via
          Wikimedia Commons, lisensi CC BY-SA 4.0.
        </p>
      </div>
    </footer>
  );
}
