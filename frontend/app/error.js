"use client";

export default function Error({ reset }) {
  return (
    <div className="state-box" role="alert">
      <h1>Gagal Memuat Data</h1>
      <p>Server sedang tidak bisa diakses. Silakan coba beberapa saat lagi.</p>
      <button type="button" className="btn btn-primary" onClick={() => reset()}>
        Coba lagi
      </button>
    </div>
  );
}
