import Link from "next/link";
import {
  IconArrowLeft,
  IconArrowRight,
  IconCalendar,
  IconSearch,
  IconX,
} from "@/components/Icons";
import { ambil, formatTanggal } from "@/lib/api";

const PAGE_SIZE = 6;

export const metadata = {
  title: "Berita",
  description:
    "Kumpulan berita, informasi kegiatan, dan pengumuman terbaru dari Pimpinan Ranting Muhammadiyah Cemani.",
};

function buatHrefBerita(page, q) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return `/berita${qs ? `?${qs}` : ""}`;
}

export default async function Berita({ searchParams }) {
  const sp = await searchParams;
  const q = typeof sp?.q === "string" ? sp.q.trim() : "";
  const rawPage = typeof sp?.page === "string" ? sp.page : "1";
  const pageNum = Number(rawPage);
  const currentPage = Number.isInteger(pageNum) && pageNum >= 1 ? pageNum : 1;

  const apiParams = new URLSearchParams();
  if (q) apiParams.set("search", q);
  if (currentPage > 1) apiParams.set("page", String(currentPage));
  const qs = apiParams.toString();

  const data = await ambil(`/api/berita/${qs ? `?${qs}` : ""}`);
  const totalPages = Math.max(1, Math.ceil((data.count || 0) / PAGE_SIZE));

  return (
    <>
      <header className="page-header">
        <h1>Berita &amp; Informasi</h1>
        <p className="page-subtitle">
          Kabar terbaru, dokumentasi kegiatan, dan pengumuman organisasi.
        </p>
      </header>

      <form action="/berita" method="GET" className="search-bar" role="search">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Cari judul atau isi berita..."
          aria-label="Cari berita"
        />
        <button type="submit" className="btn btn-primary">
          <IconSearch size={16} />
          Cari
        </button>
        {q && (
          <Link href="/berita" className="btn btn-secondary">
            <IconX size={16} />
            Reset
          </Link>
        )}
      </form>

      <p className="search-info">
        {q ? (
          <>
            Menampilkan <strong>{data.count}</strong> hasil untuk kata kunci{" "}
            <strong>&ldquo;{q}&rdquo;</strong>.
          </>
        ) : (
          <>
            Total <strong>{data.count}</strong> berita terbit.
          </>
        )}
      </p>

      {data.results.length > 0 ? (
        <div className="grid">
          {data.results.map((b) => (
            <Link className="card" key={b.id} href={`/berita/${b.slug}`}>
              {b.gambar_sampul && (
                <div className="card-media">
                  <img src={b.gambar_sampul} alt={b.judul} />
                </div>
              )}
              <span className="card-meta">
                <IconCalendar size={14} />
                {formatTanggal(b.tanggal_terbit)}
              </span>
              <h3>{b.judul}</h3>
              <p>{b.ringkasan}</p>
              <span className="card-link-hint">
                Baca selengkapnya
                <IconArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="state-box">
          <h2>Tidak ada berita ditemukan</h2>
          <p>
            {q
              ? "Coba gunakan kata kunci pencarian yang berbeda."
              : "Belum ada berita yang diterbitkan saat ini."}
          </p>
          {q && (
            <Link href="/berita" className="btn btn-secondary">
              Tampilkan Semua Berita
            </Link>
          )}
        </div>
      )}

      {data.count > PAGE_SIZE && (
        <nav className="pagination" aria-label="Navigasi halaman berita">
          {data.previous ? (
            <Link
              href={buatHrefBerita(currentPage - 1, q)}
              className="btn btn-secondary btn-sm"
            >
              <IconArrowLeft size={15} />
              Sebelumnya
            </Link>
          ) : (
            <span
              className="btn btn-secondary btn-sm"
              aria-disabled="true"
              style={{ opacity: 0.45 }}
            >
              <IconArrowLeft size={15} />
              Sebelumnya
            </span>
          )}

          <span className="pagination-info">
            Halaman {currentPage} dari {totalPages}
          </span>

          {data.next ? (
            <Link
              href={buatHrefBerita(currentPage + 1, q)}
              className="btn btn-secondary btn-sm"
            >
              Berikutnya
              <IconArrowRight size={15} />
            </Link>
          ) : (
            <span
              className="btn btn-secondary btn-sm"
              aria-disabled="true"
              style={{ opacity: 0.45 }}
            >
              Berikutnya
              <IconArrowRight size={15} />
            </span>
          )}
        </nav>
      )}
    </>
  );
}
