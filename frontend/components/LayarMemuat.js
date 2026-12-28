import gaya from "./loading.module.css";

export default function Loading() {
  return (
    <div className={gaya.layar} role="status" aria-live="polite">
      <div className={gaya.lencana}>
        <img src="/logo.svg" alt="" width={84} height={84} />
      </div>
      <p className={gaya.nama}>PRM Cemani</p>
      <p className={gaya.teks}>Sedang memuat data...</p>
      <div className={gaya.bingkai} aria-hidden="true">
        <div className={gaya.isi} />
      </div>
    </div>
  );
}
