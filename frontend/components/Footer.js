import AuthFooterLink from "./AuthFooterLink";

export default function Footer({ profil, tautan }) {
  const kontak = [profil.telepon, profil.email].filter(Boolean).join(" · ");

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="footer-brand">
            <img
              src="/logo.svg"
              alt="Logo Muhammadiyah"
              width={36}
              height={36}
            />
            <strong>{profil.nama}</strong>
          </div>
          {profil.alamat && <p className="footer-meta">{profil.alamat}</p>}
          {kontak && <p className="footer-meta">{kontak}</p>}
          {profil.jam_layanan && (
            <p className="footer-meta">{profil.jam_layanan}</p>
          )}
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Tautan Terkait</h2>
          {tautan.length > 0 ? (
            <ul className="footer-links">
              {tautan.map((t) => (
                <li key={t.id}>
                  <a href={t.url} target="_blank" rel="noopener noreferrer">
                    {t.nama}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="footer-meta">Belum ada tautan terkait.</p>
          )}
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Pengurus</h2>
          <p className="footer-meta">
            Pengelolaan berita dan pesan masuk khusus pengurus terdaftar.
          </p>
          <p className="footer-auth-wrap">
            <AuthFooterLink />
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-legal">
          <p>
            Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis
            Framework, bukan website resmi {profil.nama}.
          </p>
          <p>
            Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via
            Wikimedia Commons, lisensi CC BY-SA 4.0.
          </p>
        </div>
      </div>
    </footer>
  );
}
