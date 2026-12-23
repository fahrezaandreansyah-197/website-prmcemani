import { Suspense } from "react";
import FormMasuk from "@/components/FormMasuk";

export const metadata = {
  title: "Masuk Pengurus",
  description:
    "Halaman masuk khusus pengurus untuk mengelola berita dan pesan masuk Website PRM Cemani.",
};

export default function Masuk() {
  return (
    <div className="auth-wrap">
      <Suspense
        fallback={
          <div className="state-box" role="status">
            <div className="spinner" aria-hidden="true" />
            <p>Memuat formulir masuk...</p>
          </div>
        }
      >
        <FormMasuk />
      </Suspense>
    </div>
  );
}
