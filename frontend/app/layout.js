import { Suspense } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LayarMemuat from "@/components/LayarMemuat";
import { IS_MOCK, ambil } from "@/lib/api";
import "./globals.css";

export const dynamic = "force-dynamic"; // data selalu diambil ulang dari API

export const metadata = {
  title: { default: "PRM Cemani", template: "%s | PRM Cemani" },
  description:
    "Website Pimpinan Ranting Muhammadiyah Cemani — Profil, layanan, berita, dan agenda.",
};

// Kalau API mati atau masih bangun, header dan footer tetap tampil.
const PROFIL_BAWAAN = {
  nama: "PRM Cemani",
  nama_singkat: "PRM Cemani",
  alamat: "",
  telepon: "",
  email: "",
  jam_layanan: "",
};

async function HeaderData() {
  const profil = await ambil("/api/profil/").catch(() => PROFIL_BAWAAN);
  return <Header nama={profil.nama_singkat || profil.nama} />;
}

async function FooterData() {
  const [profil, tautan] = await Promise.all([
    ambil("/api/profil/").catch(() => PROFIL_BAWAAN),
    ambil("/api/tautan/").catch(() => []),
  ]);
  return <Footer profil={profil} tautan={tautan} />;
}

export default function RootLayout({ children }) {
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
          <Suspense fallback={<Header nama={PROFIL_BAWAAN.nama_singkat} />}>
            <HeaderData />
          </Suspense>
          <main className="site-main">
            <div className="container">
              <Suspense fallback={<LayarMemuat />}>{children}</Suspense>
            </div>
          </main>
          <Suspense fallback={<Footer profil={PROFIL_BAWAAN} tautan={[]} />}>
            <FooterData />
          </Suspense>
        </div>
      </body>
    </html>
  );
}
