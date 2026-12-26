import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { IS_MOCK, ambil } from "@/lib/api";
import "./globals.css";

export const dynamic = "force-dynamic"; // data selalu diambil ulang dari API

export const metadata = {
  title: { default: "PRM Cemani", template: "%s | PRM Cemani" },
  description:
    "Website Pimpinan Ranting Muhammadiyah Cemani — Profil, layanan, berita, dan agenda.",
};

export default async function RootLayout({ children }) {
  // Kalau API mati, header dan footer tetap tampil.
  let profil = {
    nama: "PRM Cemani",
    nama_singkat: "PRM Cemani",
    alamat: "",
    telepon: "",
    email: "",
    jam_layanan: "",
  };
  let tautan = [];

  try {
    [profil, tautan] = await Promise.all([
      ambil("/api/profil/"),
      ambil("/api/tautan/"),
    ]);
  } catch (e) {
    console.error("Gagal memuat profil/tautan di layout:", e);
  }

  return (
    <html lang="id">
      <body>
        <div className="page-shell">
          {IS_MOCK && (
            <div className="mock-banner" role="status">
              <div className="container">
                <strong>Mode Data Contoh:</strong>{" "}
                <code>NEXT_PUBLIC_API_URL</code> belum diisi di{" "}
                <code>.env.local</code>. Seluruh data bertanda{" "}
                <code>[CONTOH]</code> hanya untuk pratinjau.
              </div>
            </div>
          )}
          <Header
            nama={profil.nama_singkat || profil.nama}
            organisasiInduk={profil.organisasi_induk}
            jamLayanan={profil.jam_layanan}
            telepon={profil.telepon}
          />
          <main className="site-main">
            <div className="container">{children}</div>
          </main>
          <Footer profil={profil} tautan={tautan} />
        </div>
      </body>
    </html>
  );
}
