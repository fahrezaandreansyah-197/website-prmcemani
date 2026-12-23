export default function Loading() {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>Memuat data...</p>
    </div>
  );
}
