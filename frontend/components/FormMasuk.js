"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { IS_MOCK } from "@/lib/api";
import { isAuthenticated, login } from "@/lib/auth";

export default function FormMasuk() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const alasan = searchParams.get("alasan");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [mengirim, setMengirim] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/kelola");
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMengirim(true);

    try {
      await login(username, password);
      router.replace("/kelola");
    } catch (err) {
      setError(
        err.message || "Gagal masuk. Periksa kembali nama pengguna dan kata sandi."
      );
    } finally {
      setMengirim(false);
    }
  };

  return (
    <section className="form-card">
      <span className="eyebrow eyebrow-light">Akses Pengurus</span>
      <h1 style={{ margin: "0 0 8px", color: "var(--hijau-gelap)" }}>
        Masuk Pengurus
      </h1>
      <p className="page-subtitle" style={{ marginBottom: 20 }}>
        Masuk menggunakan akun staf untuk mengelola berita dan membaca pesan masuk.
      </p>

      {alasan === "kedaluwarsa" && (
        <div className="alert alert-warn" role="alert">
          Sesi Anda telah berakhir. Silakan masuk kembali untuk melanjutkan.
        </div>
      )}

      {IS_MOCK && (
        <div className="alert alert-info">
          <strong>Mode Data Contoh:</strong> Backend belum tersambung. Anda dapat
          memasukkan nama pengguna dan kata sandi apa saja untuk mencoba panel{" "}
          <code>/kelola</code>.
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="username">Nama Pengguna</label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Kata Sandi</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%" }}
          disabled={mengirim}
        >
          {mengirim ? "Memverifikasi..." : "Masuk"}
        </button>
      </form>
    </section>
  );
}
