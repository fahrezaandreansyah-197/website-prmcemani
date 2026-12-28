"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import {
  IconAlertCircle,
  IconCheckCircle,
  IconInbox,
  IconLayoutDashboard,
  IconLogOut,
  IconNewspaper,
  IconPencil,
  IconPlus,
  IconTrash,
  IconUpload,
} from "@/components/Icons";
import {
  IS_MOCK,
  dariDatetimeLocal,
  formatTanggalWaktu,
  keDatetimeLocal,
} from "@/lib/api";
import {
  AUTH_CHANGE_EVENT,
  ApiValidationError,
  AuthError,
  ForbiddenError,
  apiAuthFetch,
  getSession,
  isAuthenticated,
  logout,
} from "@/lib/auth";
import { mockBeritaKelolaAwal, mockPesanAwal } from "@/lib/mock";

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB (sesuai batas backend & Vercel)

function subscribeAuth(cb) {
  window.addEventListener(AUTH_CHANGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function getFormKosong() {
  return {
    id: null,
    judul: "",
    ringkasan: "",
    isi: "",
    tanggal_terbit: keDatetimeLocal(new Date().toISOString()),
    terbit: false,
    gambar_url_lama: null,
  };
}

function buatSlugSederhana(teks) {
  return (teks || "berita")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

function ambilErrorField(value) {
  if (!value) return "";
  return Array.isArray(value) ? value.join(" ") : String(value);
}

export default function PanelKelola() {
  const router = useRouter();
  const sudahMasuk = useSyncExternalStore(
    subscribeAuth,
    () => isAuthenticated(),
    () => null
  );
  const username = useSyncExternalStore(
    subscribeAuth,
    () => getSession().username || "Pengurus",
    () => "Pengurus"
  );

  const [tab, setTab] = useState("berita");
  const [beritaList, setBeritaList] = useState([]);
  const [pesanList, setPesanList] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [errorUtama, setErrorUtama] = useState("");
  const [ditolak, setDitolak] = useState(false);

  // State form tambah/edit berita
  const [modeForm, setModeForm] = useState(false);
  const [form, setForm] = useState(getFormKosong);
  const [fileGambar, setFileGambar] = useState(null);
  const [previewGambar, setPreviewGambar] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [formBanner, setFormBanner] = useState("");
  const [menyimpan, setMenyimpan] = useState(false);
  const [pesanSukses, setPesanSukses] = useState("");
  const [sedangTandaiId, setSedangTandaiId] = useState(null);
  const [sedangHapusId, setSedangHapusId] = useState(null);

  const ambilSemuaData = useCallback(async () => {
    if (IS_MOCK) {
      await new Promise((r) => setTimeout(r, 200));
      return {
        berita: mockBeritaKelolaAwal.map((b) => ({ ...b })),
        pesan: mockPesanAwal.map((p) => ({ ...p })),
      };
    }

    const [dataBerita, dataPesan] = await Promise.all([
      apiAuthFetch("/api/kelola/berita/"),
      apiAuthFetch("/api/kelola/pesan/"),
    ]);

    return {
      berita: Array.isArray(dataBerita) ? dataBerita : dataBerita.results || [],
      pesan: Array.isArray(dataPesan) ? dataPesan : dataPesan.results || [],
    };
  }, []);

  const muatData = useCallback(async () => {
    setMemuat(true);
    setErrorUtama("");
    setDitolak(false);

    try {
      const { berita, pesan } = await ambilSemuaData();
      setBeritaList((prev) => (IS_MOCK && prev.length > 0 ? prev : berita));
      setPesanList((prev) => (IS_MOCK && prev.length > 0 ? prev : pesan));
    } catch (err) {
      if (err instanceof AuthError) {
        router.replace("/masuk?alasan=kedaluwarsa");
        return;
      }
      if (err instanceof ForbiddenError) {
        setDitolak(true);
        return;
      }
      setErrorUtama(
        err.message || "Gagal memuat data dashboard. Silakan coba lagi."
      );
    } finally {
      setMemuat(false);
    }
  }, [router, ambilSemuaData]);

  useEffect(() => {
    if (sudahMasuk === false) {
      router.replace("/masuk");
      return;
    }
    if (sudahMasuk !== true) return;

    let dibatalkan = false;
    ambilSemuaData()
      .then(({ berita, pesan }) => {
        if (dibatalkan) return;
        setBeritaList((prev) => (IS_MOCK && prev.length > 0 ? prev : berita));
        setPesanList((prev) => (IS_MOCK && prev.length > 0 ? prev : pesan));
        setErrorUtama("");
        setDitolak(false);
      })
      .catch((err) => {
        if (dibatalkan) return;
        if (err instanceof AuthError) {
          router.replace("/masuk?alasan=kedaluwarsa");
          return;
        }
        if (err instanceof ForbiddenError) {
          setDitolak(true);
          return;
        }
        setErrorUtama(
          err.message || "Gagal memuat data dashboard. Silakan coba lagi."
        );
      })
      .finally(() => {
        if (!dibatalkan) setMemuat(false);
      });

    return () => {
      dibatalkan = true;
    };
  }, [sudahMasuk, router, ambilSemuaData]);

  useEffect(() => {
    return () => {
      if (previewGambar && previewGambar.startsWith("blob:")) {
        URL.revokeObjectURL(previewGambar);
      }
    };
  }, [previewGambar]);

  const handleKeluar = () => {
    logout();
    router.replace("/masuk");
  };

  const bukaTambah = () => {
    setPesanSukses("");
    setFormBanner("");
    setFormErrors({});
    setFileGambar(null);
    setPreviewGambar("");
    setForm(getFormKosong());
    setModeForm(true);
  };

  const bukaEdit = (item) => {
    setPesanSukses("");
    setFormBanner("");
    setFormErrors({});
    setFileGambar(null);
    setPreviewGambar(item.gambar_sampul || "");
    setForm({
      id: item.id,
      judul: item.judul || "",
      ringkasan: item.ringkasan || "",
      isi: item.isi || "",
      tanggal_terbit: keDatetimeLocal(item.tanggal_terbit),
      terbit: Boolean(item.terbit),
      gambar_url_lama: item.gambar_sampul || null,
    });
    setModeForm(true);
  };

  const batalForm = () => {
    setModeForm(false);
    setFileGambar(null);
    setPreviewGambar("");
    setFormErrors({});
    setFormBanner("");
  };

  const handlePilihGambar = (e) => {
    const file = e.target.files?.[0];
    setFormErrors((prev) => ({ ...prev, gambar_sampul: "" }));

    if (!file) {
      setFileGambar(null);
      setPreviewGambar(form.gambar_url_lama || "");
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      e.target.value = "";
      setFileGambar(null);
      setPreviewGambar(form.gambar_url_lama || "");
      setFormErrors((prev) => ({
        ...prev,
        gambar_sampul: "Ukuran gambar maksimal 4 MB.",
      }));
      return;
    }

    setFileGambar(file);
    setPreviewGambar(URL.createObjectURL(file));
  };

  const handleSimpanBerita = async (e) => {
    e.preventDefault();
    setFormErrors({});
    setFormBanner("");
    setPesanSukses("");

    const err = {};
    if (!form.judul.trim()) err.judul = "Judul wajib diisi.";
    if (!form.isi.trim()) err.isi = "Isi berita wajib diisi.";
    if (fileGambar && fileGambar.size > MAX_IMAGE_BYTES) {
      err.gambar_sampul = "Ukuran gambar maksimal 4 MB.";
    }
    if (Object.keys(err).length > 0) {
      setFormErrors(err);
      return;
    }

    setMenyimpan(true);
    const isoTanggal = dariDatetimeLocal(form.tanggal_terbit);

    try {
      if (IS_MOCK) {
        await new Promise((r) => setTimeout(r, 250));
        const previewFinal = fileGambar ? previewGambar : form.gambar_url_lama;
        if (form.id) {
          setBeritaList((prev) =>
            prev.map((b) =>
              b.id === form.id
                ? {
                    ...b,
                    judul: form.judul.trim(),
                    ringkasan: form.ringkasan.trim(),
                    isi: form.isi.trim(),
                    tanggal_terbit: isoTanggal,
                    terbit: form.terbit,
                    gambar_sampul: previewFinal,
                  }
                : b
            )
          );
          setPesanSukses("Simulasi: berita berhasil diperbarui (mode data contoh).");
        } else {
          const nextId =
            beritaList.reduce((max, b) => Math.max(max, b.id), 0) + 1;
          setBeritaList((prev) => [
            {
              id: nextId,
              judul: form.judul.trim(),
              slug: `${buatSlugSederhana(form.judul)}-${nextId}`,
              ringkasan: form.ringkasan.trim(),
              isi: form.isi.trim(),
              tanggal_terbit: isoTanggal,
              terbit: form.terbit,
              gambar_sampul: previewFinal || null,
            },
            ...prev,
          ]);
          setPesanSukses("Simulasi: berita baru berhasil ditambahkan (mode data contoh).");
        }
        setModeForm(false);
        setFileGambar(null);
        return;
      }

      const body = new FormData();
      body.append("judul", form.judul.trim());
      body.append("ringkasan", form.ringkasan.trim());
      body.append("isi", form.isi.trim());
      body.append("tanggal_terbit", isoTanggal);
      body.append("terbit", form.terbit ? "true" : "false");
      if (fileGambar) {
        body.append("gambar_sampul", fileGambar);
      }

      const path = form.id
        ? `/api/kelola/berita/${form.id}/`
        : "/api/kelola/berita/";
      const method = form.id ? "PATCH" : "POST";
      const hasil = await apiAuthFetch(path, { method, body });

      if (form.id) {
        setBeritaList((prev) => prev.map((b) => (b.id === hasil.id ? hasil : b)));
        setPesanSukses("Berita berhasil diperbarui.");
      } else {
        setBeritaList((prev) => [hasil, ...prev]);
        setPesanSukses("Berita baru berhasil disimpan.");
      }
      setModeForm(false);
      setFileGambar(null);
      setPreviewGambar("");
    } catch (err) {
      if (err instanceof AuthError) {
        router.replace("/masuk?alasan=kedaluwarsa");
        return;
      }
      if (err instanceof ForbiddenError) {
        setDitolak(true);
        return;
      }
      if (err instanceof ApiValidationError) {
        const mapped = {};
        for (const [k, v] of Object.entries(err.fields || {})) {
          if (k === "non_field_errors" || k === "detail") {
            setFormBanner(ambilErrorField(v));
          } else {
            mapped[k] = ambilErrorField(v);
          }
        }
        setFormErrors(mapped);
        if (Object.keys(mapped).length === 0 && !formBanner) {
          setFormBanner(err.message);
        }
        return;
      }
      setFormBanner(err.message || "Gagal menyimpan berita.");
    } finally {
      setMenyimpan(false);
    }
  };

  const handleHapusBerita = async (item) => {
    const konfirmasi = window.confirm(
      `Yakin ingin menghapus berita "${item.judul}"?`
    );
    if (!konfirmasi) return;

    setPesanSukses("");
    setErrorUtama("");
    setSedangHapusId(item.id);

    try {
      if (IS_MOCK) {
        await new Promise((r) => setTimeout(r, 200));
        setBeritaList((prev) => prev.filter((b) => b.id !== item.id));
        setPesanSukses("Simulasi: berita berhasil dihapus (mode data contoh).");
        return;
      }

      await apiAuthFetch(`/api/kelola/berita/${item.id}/`, {
        method: "DELETE",
      });
      setBeritaList((prev) => prev.filter((b) => b.id !== item.id));
      setPesanSukses("Berita berhasil dihapus.");
    } catch (err) {
      if (err instanceof AuthError) {
        router.replace("/masuk?alasan=kedaluwarsa");
        return;
      }
      if (err instanceof ForbiddenError) {
        setDitolak(true);
        return;
      }
      setErrorUtama(err.message || "Gagal menghapus berita.");
    } finally {
      setSedangHapusId(null);
    }
  };

  const handleTandaiDibaca = async (pesan) => {
    setErrorUtama("");
    setSedangTandaiId(pesan.id);

    try {
      if (IS_MOCK) {
        await new Promise((r) => setTimeout(r, 200));
        setPesanList((prev) =>
          prev.map((p) => (p.id === pesan.id ? { ...p, sudah_dibaca: true } : p))
        );
        return;
      }

      const updated = await apiAuthFetch(`/api/kelola/pesan/${pesan.id}/baca/`, {
        method: "POST",
      });
      setPesanList((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    } catch (err) {
      if (err instanceof AuthError) {
        router.replace("/masuk?alasan=kedaluwarsa");
        return;
      }
      if (err instanceof ForbiddenError) {
        setDitolak(true);
        return;
      }
      setErrorUtama(err.message || "Gagal memperbarui status pesan.");
    } finally {
      setSedangTandaiId(null);
    }
  };

  if (sudahMasuk !== true) {
    return (
      <div className="state-box" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Memeriksa sesi masuk...</p>
      </div>
    );
  }

  if (ditolak) {
    return (
      <div className="state-box" role="alert">
        <div className="state-icon">
          <IconAlertCircle size={24} />
        </div>
        <h1>Akses Ditolak</h1>
        <p>
          Akun Anda tidak memiliki izin staf (<code>is_staff</code>) untuk
          mengelola konten website.
        </p>
        <button type="button" className="btn btn-primary" onClick={handleKeluar}>
          <IconLogOut size={16} />
          Keluar &amp; Ganti Akun
        </button>
      </div>
    );
  }

  const jumlahBelumDibaca = pesanList.filter((p) => !p.sudah_dibaca).length;

  return (
    <>
      <header className="kelola-header">
        <div>
          <span className="eyebrow">
            <IconLayoutDashboard size={14} />
            Dashboard Pengurus
          </span>
          <h1>Kelola Konten</h1>
        </div>
        <div className="kelola-user">
          <span>
            Masuk sebagai <strong>{username}</strong>
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleKeluar}
          >
            <IconLogOut size={15} />
            Keluar
          </button>
        </div>
      </header>

      {IS_MOCK && (
        <div className="alert alert-info">
          <IconAlertCircle size={18} />
          <span>
            <strong>Mode Data Contoh:</strong> Perubahan berita dan status pesan
            hanya tersimpan sementara di memori browser hingga backend dihubungkan.
          </span>
        </div>
      )}

      {pesanSukses && (
        <div className="alert alert-success" role="status">
          <IconCheckCircle size={18} />
          <span>{pesanSukses}</span>
        </div>
      )}

      {errorUtama && (
        <div className="alert alert-error" role="alert">
          <IconAlertCircle size={18} />
          <span>
            {errorUtama}{" "}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ marginLeft: 8 }}
              onClick={muatData}
            >
              Muat ulang
            </button>
          </span>
        </div>
      )}

      <div className="tabs" role="tablist" aria-label="Menu pengelolaan">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "berita"}
          className={`tab-btn${tab === "berita" ? " is-active" : ""}`}
          onClick={() => setTab("berita")}
        >
          <IconNewspaper size={16} />
          Kelola Berita ({beritaList.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "pesan"}
          className={`tab-btn${tab === "pesan" ? " is-active" : ""}`}
          onClick={() => {
            setTab("pesan");
            setModeForm(false);
          }}
        >
          <IconInbox size={16} />
          Pesan Masuk
          {jumlahBelumDibaca > 0 && (
            <span className="tab-count">{jumlahBelumDibaca}</span>
          )}
        </button>
      </div>

      {memuat ? (
        <div className="state-box" role="status">
          <div className="spinner" aria-hidden="true" />
          <p>Memuat data dashboard...</p>
        </div>
      ) : tab === "berita" ? (
        modeForm ? (
          <section className="form-card">
            <h2>{form.id ? "Ubah Berita" : "Tambah Berita Baru"}</h2>

            {formBanner && (
              <div className="alert alert-error" role="alert">
                <IconAlertCircle size={18} />
                <span>{formBanner}</span>
              </div>
            )}

            <form onSubmit={handleSimpanBerita} noValidate>
              <div className="field">
                <label htmlFor="judul">Judul Berita</label>
                <input
                  id="judul"
                  type="text"
                  maxLength={200}
                  value={form.judul}
                  onChange={(e) => setForm((f) => ({ ...f, judul: e.target.value }))}
                  className={formErrors.judul ? "is-invalid" : ""}
                  required
                />
                {formErrors.judul && (
                  <p className="field-error" role="alert">
                    {formErrors.judul}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="ringkasan">Ringkasan (opsional)</label>
                <input
                  id="ringkasan"
                  type="text"
                  maxLength={300}
                  value={form.ringkasan}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, ringkasan: e.target.value }))
                  }
                  className={formErrors.ringkasan ? "is-invalid" : ""}
                />
                {formErrors.ringkasan && (
                  <p className="field-error" role="alert">
                    {formErrors.ringkasan}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="isi">Isi Berita</label>
                <textarea
                  id="isi"
                  rows={8}
                  value={form.isi}
                  onChange={(e) => setForm((f) => ({ ...f, isi: e.target.value }))}
                  className={formErrors.isi ? "is-invalid" : ""}
                  required
                />
                {formErrors.isi && (
                  <p className="field-error" role="alert">
                    {formErrors.isi}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="tanggal_terbit">Tanggal &amp; Jam Terbit (WIB)</label>
                <input
                  id="tanggal_terbit"
                  type="datetime-local"
                  value={form.tanggal_terbit}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, tanggal_terbit: e.target.value }))
                  }
                  className={formErrors.tanggal_terbit ? "is-invalid" : ""}
                />
                {formErrors.tanggal_terbit && (
                  <p className="field-error" role="alert">
                    {formErrors.tanggal_terbit}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="gambar_sampul">Gambar Sampul (maks. 4 MB)</label>
                <input
                  id="gambar_sampul"
                  type="file"
                  accept="image/*"
                  onChange={handlePilihGambar}
                />
                <p className="field-hint">
                  <IconUpload size={14} />
                  {form.id
                    ? "Kosongkan jika tidak ingin mengganti gambar sampul saat ini."
                    : "Opsional. Format gambar umum (JPG, PNG, WebP), maksimal 4 MB."}
                </p>
                {formErrors.gambar_sampul && (
                  <p className="field-error" role="alert">
                    {formErrors.gambar_sampul}
                  </p>
                )}
                {previewGambar && (
                  <img
                    src={previewGambar}
                    alt="Pratinjau gambar sampul"
                    className="image-preview"
                  />
                )}
              </div>

              <div className="field">
                <label className="checkbox-row" htmlFor="terbit">
                  <input
                    id="terbit"
                    type="checkbox"
                    checked={form.terbit}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, terbit: e.target.checked }))
                    }
                  />
                  Terbitkan berita (tidak dicentang = simpan sebagai draf)
                </label>
              </div>

              <div className="table-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={menyimpan}
                >
                  {menyimpan
                    ? "Menyimpan..."
                    : form.id
                      ? "Simpan Perubahan"
                      : "Simpan Berita"}
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={batalForm}
                  disabled={menyimpan}
                >
                  Batal
                </button>
              </div>
            </form>
          </section>
        ) : (
          <section>
            <div className="toolbar-row">
              <p className="search-info" style={{ margin: 0 }}>
                Menampilkan semua berita termasuk yang berstatus <strong>Draf</strong>.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={bukaTambah}
              >
                <IconPlus size={16} />
                Tambah Berita
              </button>
            </div>

            {beritaList.length > 0 ? (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Judul</th>
                      <th>Status</th>
                      <th>Tanggal Terbit</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {beritaList.map((b) => (
                      <tr key={b.id}>
                        <td>
                          <strong>{b.judul}</strong>
                          {b.ringkasan && (
                            <div style={{ fontSize: "0.84rem", color: "var(--teks-muted)" }}>
                              {b.ringkasan}
                            </div>
                          )}
                        </td>
                        <td>
                          <span
                            className={`badge ${b.terbit ? "badge-success" : "badge-draft"}`}
                          >
                            {b.terbit ? "Terbit" : "Draf"}
                          </span>
                        </td>
                        <td>{formatTanggalWaktu(b.tanggal_terbit)}</td>
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => bukaEdit(b)}
                            >
                              <IconPencil size={14} />
                              Ubah
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              disabled={sedangHapusId === b.id}
                              onClick={() => handleHapusBerita(b)}
                            >
                              <IconTrash size={14} />
                              {sedangHapusId === b.id ? "Menghapus..." : "Hapus"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="state-box">
                <p>Belum ada berita. Klik tombol &ldquo;Tambah Berita&rdquo; untuk memulai.</p>
              </div>
            )}
          </section>
        )
      ) : (
        <section>
          {pesanList.length > 0 ? (
            <div className="pesan-list">
              {pesanList.map((p) => (
                <article
                  key={p.id}
                  className={`pesan-card${p.sudah_dibaca ? "" : " is-unread"}`}
                >
                  <div className="pesan-head">
                    <h3>{p.subjek}</h3>
                    <span
                      className={`badge ${p.sudah_dibaca ? "badge-read" : "badge-unread"}`}
                    >
                      {p.sudah_dibaca ? "Sudah dibaca" : "Belum dibaca"}
                    </span>
                  </div>
                  <p className="pesan-meta">
                    Dari: <strong>{p.nama}</strong> ({p.email}) ·{" "}
                    {formatTanggalWaktu(p.waktu_kirim)}
                  </p>
                  <p className="pesan-body">{p.pesan}</p>
                  {!p.sudah_dibaca && (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={sedangTandaiId === p.id}
                      onClick={() => handleTandaiDibaca(p)}
                    >
                      <IconCheckCircle size={14} />
                      {sedangTandaiId === p.id
                        ? "Memperbarui..."
                        : "Tandai Sudah Dibaca"}
                    </button>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="state-box">
              <p>Belum ada pesan masuk dari masyarakat.</p>
            </div>
          )}
        </section>
      )}
    </>
  );
}
