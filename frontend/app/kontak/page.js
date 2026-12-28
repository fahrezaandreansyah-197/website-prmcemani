import FormKontak from "@/components/FormKontak";
import {
  IconBuilding,
  IconClock,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@/components/Icons";
import { ambil } from "@/lib/api";

export const metadata = {
  title: "Kontak",
  description:
    "Alamat sekretariat, jam layanan, kontak resmi, dan formulir pengiriman pesan ke Pimpinan Ranting Muhammadiyah Cemani.",
};

export default async function Kontak() {
  const profil = await ambil("/api/profil/");

  return (
    <>
      <header className="page-header">
        <h1>Hubungi Kami</h1>
        <p className="page-subtitle">
          Informasi kontak resmi sekretariat dan formulir pesan masyarakat.
        </p>
      </header>

      <div className="contact-layout">
        <aside className="content-panel">
          <h2>Informasi Sekretariat</h2>
          <div className="info-list">
            <div className="info-item">
              <div className="icon-tile">
                <IconBuilding size={18} />
              </div>
              <div>
                <strong>Organisasi</strong>
                <p>{profil.nama}</p>
              </div>
            </div>
            <div className="info-item">
              <div className="icon-tile">
                <IconMapPin size={18} />
              </div>
              <div>
                <strong>Alamat</strong>
                <p>{profil.alamat || "Belum tersedia."}</p>
              </div>
            </div>
            <div className="info-item">
              <div className="icon-tile">
                <IconClock size={18} />
              </div>
              <div>
                <strong>Jam Layanan</strong>
                <p>{profil.jam_layanan || "Belum tersedia."}</p>
              </div>
            </div>
            {profil.telepon && (
              <div className="info-item">
                <div className="icon-tile">
                  <IconPhone size={18} />
                </div>
                <div>
                  <strong>Telepon</strong>
                  <p>{profil.telepon}</p>
                </div>
              </div>
            )}
            {profil.email && (
              <div className="info-item">
                <div className="icon-tile">
                  <IconMail size={18} />
                </div>
                <div>
                  <strong>Email</strong>
                  <p>{profil.email}</p>
                </div>
              </div>
            )}
          </div>
        </aside>

        <FormKontak />
      </div>
    </>
  );
}
