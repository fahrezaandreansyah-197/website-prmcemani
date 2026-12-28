"use client";

import { useState } from "react";
import { IconAlertCircle, IconCheckCircle } from "@/components/Icons";
import { API_URL, IS_MOCK } from "@/lib/api";

const INITIAL = { nama: "", email: "", subjek: "", pesan: "" };

function ambilErrorField(value) {
  if (!value) return "";
  return Array.isArray(value) ? value.join(" ") : String(value);
}

export default function FormKontak() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [sukses, setSukses] = useState("");
  const [mengirim, setMengirim] = useState(false);

  const ubahField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
    if (sukses) setSukses("");
    if (generalError) setGeneralError("");
  };

  const validasiLokal = () => {
    const err = {};
    if (!form.nama.trim()) err.nama = "Nama wajib diisi.";
    if (!form.email.trim()) {
      err.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      err.email = "Masukkan alamat email yang valid.";
    }
    if (!form.subjek.trim()) err.subjek = "Subjek wajib diisi.";
    if (form.pesan.trim().length < 20) {
      err.pesan = "Pesan minimal 20 karakter.";
    }
    return err;
  };

  const kirim = async (e) => {
    e.preventDefault();
    setGeneralError("");
    setSukses("");

    const lokal = validasiLokal();
    if (Object.keys(lokal).length > 0) {
      setErrors(lokal);
      return;
    }

    setMengirim(true);
    setErrors({});

    try {
      if (IS_MOCK) {
        await new Promise((r) => setTimeout(r, 350));
        setForm(INITIAL);
        setSukses(
          "Simulasi berhasil: pesan valid telah diterima (mode data contoh, tidak dikirim ke server)."
        );
        return;
      }

      const res = await fetch(`${API_URL}/api/pesan/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: form.nama.trim(),
          email: form.email.trim(),
          subjek: form.subjek.trim(),
          pesan: form.pesan.trim(),
        }),
      });

      if (res.status === 201) {
        setForm(INITIAL);
        setSukses("Terima kasih, pesan Anda telah berhasil dikirim.");
        return;
      }

      if (res.status === 429) {
        setGeneralError(
          "Terlalu banyak pengiriman pesan dalam waktu singkat (batas 5 pesan/jam). Silakan coba lagi nanti."
        );
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (res.status === 400 && data && typeof data === "object") {
        const fieldErr = {};
        for (const key of ["nama", "email", "subjek", "pesan"]) {
          if (data[key]) fieldErr[key] = ambilErrorField(data[key]);
        }
        setErrors(fieldErr);
        if (data.non_field_errors || data.detail) {
          setGeneralError(ambilErrorField(data.non_field_errors || data.detail));
        } else if (Object.keys(fieldErr).length === 0) {
          setGeneralError("Data tidak valid. Periksa kembali isian formulir.");
        }
        return;
      }

      setGeneralError(
        data.detail || "Gagal mengirim pesan. Silakan coba beberapa saat lagi."
      );
    } catch {
      setGeneralError(
        "Tidak dapat terhubung ke server. Periksa koneksi Anda dan coba lagi."
      );
    } finally {
      setMengirim(false);
    }
  };

  const panjangPesan = form.pesan.trim().length;

  return (
    <section className="form-card">
      <h2>Kirim Pesan</h2>

      {IS_MOCK && (
        <div className="alert alert-info">
          <IconAlertCircle size={18} />
          <span>
            Mode data contoh aktif: validasi formulir dan konfirmasi sukses disimulasikan di browser.
          </span>
        </div>
      )}

      {sukses && (
        <div className="alert alert-success" role="status">
          <IconCheckCircle size={18} />
          <span>{sukses}</span>
        </div>
      )}

      {generalError && (
        <div className="alert alert-error" role="alert">
          <IconAlertCircle size={18} />
          <span>{generalError}</span>
        </div>
      )}

      <form onSubmit={kirim} noValidate>
        <div className="field">
          <label htmlFor="nama">Nama Lengkap</label>
          <input
            id="nama"
            name="nama"
            type="text"
            maxLength={100}
            value={form.nama}
            onChange={ubahField("nama")}
            className={errors.nama ? "is-invalid" : ""}
            aria-invalid={Boolean(errors.nama)}
            aria-describedby={errors.nama ? "err-nama" : undefined}
            required
          />
          {errors.nama && (
            <p id="err-nama" className="field-error" role="alert">
              {errors.nama}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={ubahField("email")}
            className={errors.email ? "is-invalid" : ""}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            required
          />
          {errors.email && (
            <p id="err-email" className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="subjek">Subjek</label>
          <input
            id="subjek"
            name="subjek"
            type="text"
            maxLength={150}
            value={form.subjek}
            onChange={ubahField("subjek")}
            className={errors.subjek ? "is-invalid" : ""}
            aria-invalid={Boolean(errors.subjek)}
            aria-describedby={errors.subjek ? "err-subjek" : undefined}
            required
          />
          {errors.subjek && (
            <p id="err-subjek" className="field-error" role="alert">
              {errors.subjek}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="pesan">Pesan</label>
          <textarea
            id="pesan"
            name="pesan"
            rows={5}
            value={form.pesan}
            onChange={ubahField("pesan")}
            className={errors.pesan ? "is-invalid" : ""}
            aria-invalid={Boolean(errors.pesan)}
            aria-describedby={errors.pesan ? "err-pesan hint-pesan" : "hint-pesan"}
            required
          />
          <p id="hint-pesan" className="field-hint">
            Minimal 20 karakter ({panjangPesan}/20).
          </p>
          {errors.pesan && (
            <p id="err-pesan" className="field-error" role="alert">
              {errors.pesan}
            </p>
          )}
        </div>

        <button type="submit" className="btn btn-primary" disabled={mengirim}>
          {mengirim ? "Mengirim..." : "Kirim Pesan"}
        </button>
      </form>
    </section>
  );
}
