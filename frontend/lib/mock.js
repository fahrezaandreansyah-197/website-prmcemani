// DATA CONTOH, bukan data asli organisasi.
// Bentuk respons dibuat sama persis dengan kontrak API Django + DRF.
// Dipakai hanya saat NEXT_PUBLIC_API_URL kosong.

const PAGE_SIZE_BERITA = 6;

export const mockProfil = {
  nama: "[CONTOH] PRM Cemani",
  nama_singkat: "[CONTOH] PRM Cemani",
  jenis: "prm",
  organisasi_induk: "[CONTOH] PCM Grogol",
  tagline: "[CONTOH] Tagline singkat organisasi akan ditampilkan di sini setelah data riil diisi di backend.",
  tentang:
    "[CONTOH] Ini adalah ringkasan profil organisasi contoh untuk keperluan pratinjau tampilan. Silakan ganti dengan profil resmi PRM Cemani melalui panel admin Django atau perintah seed_data.",
  sejarah:
    "[CONTOH] Sejarah singkat berdirinya organisasi ditampilkan pada bagian ini. Gunakan data riil yang telah dikonfirmasi oleh pengurus beserta sumbernya.\n\n[CONTOH] Paragraf kedua sejarah dapat menjelaskan perkembangan amal usaha, kegiatan dakwah, dan kontribusi sosial bagi masyarakat sekitar.",
  visi: "[CONTOH] Menjadi ranting unggulan yang mencerahkan dan memberdayakan umat di bidang dakwah, pendidikan, serta sosial kemasyarakatan.",
  misi: [
    "[CONTOH] Menyelenggarakan kegiatan dakwah dan pengajian rutin yang mencerahkan masyarakat.",
    "[CONTOH] Menguatkan layanan sosial, kesehatan, dan kepedulian terhadap warga yang membutuhkan.",
    "[CONTOH] Membina kader, pemuda, dan jamaah melalui program yang terarah dan berkelanjutan.",
  ].join("\n"),
  alamat: "[CONTOH] Alamat Sekretariat PRM Cemani (isi data resmi di backend)",
  telepon: "[CONTOH] 0271-000000",
  email: "contoh@example.com",
  jam_layanan: "[CONTOH] Senin–Sabtu, 08.00–14.00 WIB",
  gambar_hero: null,
  angka_1_label: "[CONTOH] Angka Penting 1",
  angka_1_nilai: "0",
  angka_2_label: "[CONTOH] Angka Penting 2",
  angka_2_nilai: "0",
  angka_3_label: "[CONTOH] Angka Penting 3",
  angka_3_nilai: "0",
};

export const mockPengurus = [
  { id: 1, nama: "[CONTOH] Nama Ketua", jabatan: "Ketua", periode: "2022–2027", foto: null, urutan: 1 },
  { id: 2, nama: "[CONTOH] Nama Wakil Ketua", jabatan: "Wakil Ketua", periode: "2022–2027", foto: null, urutan: 2 },
  { id: 3, nama: "[CONTOH] Nama Sekretaris", jabatan: "Sekretaris", periode: "2022–2027", foto: null, urutan: 3 },
  { id: 4, nama: "[CONTOH] Nama Bendahara", jabatan: "Bendahara", periode: "2022–2027", foto: null, urutan: 4 },
];

export const mockLayanan = [
  {
    id: 1,
    nama: "[CONTOH] Pengajian Rutin",
    slug: "contoh-pengajian-rutin",
    ringkasan: "[CONTOH] Kajian keislaman berkala untuk warga dan jamaah di lingkungan ranting.",
    deskripsi:
      "[CONTOH] Program ini menggambarkan penyajian deskripsi layanan pengajian rutin.\n\n[CONTOH] Informasi jadwal, pemateri, lokasi, dan sasaran jamaah dapat diisi secara lengkap melalui panel admin Django.",
    gambar: null,
    urutan: 1,
  },
  {
    id: 2,
    nama: "[CONTOH] Santunan Sosial",
    slug: "contoh-santunan-sosial",
    ringkasan: "[CONTOH] Kegiatan kepedulian sosial dan bantuan kemasyarakatan bagi warga.",
    deskripsi:
      "[CONTOH] Program ini merupakan contoh layanan sosial masyarakat.\n\n[CONTOH] Deskripsi riil akan memuat cakupan program, mekanisme penyaluran, dan kontak sekretariat resmi.",
    gambar: null,
    urutan: 2,
  },
  {
    id: 3,
    nama: "[CONTOH] Pembinaan Remaja",
    slug: "contoh-pembinaan-remaja",
    ringkasan: "[CONTOH] Ruang belajar, diskusi, dan kegiatan kepemudaan yang positif.",
    deskripsi:
      "[CONTOH] Program ini merupakan contoh layanan pembinaan generasi muda.\n\n[CONTOH] Detail kegiatan rutin, pelatihan, dan kolaborasi organisasi otonom dapat ditambahkan dari backend.",
    gambar: null,
    urutan: 3,
  },
  {
    id: 4,
    nama: "[CONTOH] Layanan Masjid & Dakwah",
    slug: "contoh-layanan-masjid",
    ringkasan: "[CONTOH] Pengelolaan kegiatan ibadah, kajian tematik, dan informasi keagamaan.",
    deskripsi:
      "[CONTOH] Program ini menampilkan contoh informasi layanan masjid dan dakwah.\n\n[CONTOH] Seluruh isi contoh ini akan terganti otomatis ketika frontend terhubung ke API backend.",
    gambar: null,
    urutan: 4,
  },
];

export const mockBeritaKelolaAwal = [
  {
    id: 1,
    judul: "[CONTOH] Judul Berita Pengajian Ranting Pertama",
    slug: "contoh-berita-pengajian-pertama",
    ringkasan: "[CONTOH] Ringkasan singkat berita pertama untuk menguji tampilan kartu di beranda dan daftar berita.",
    isi: "[CONTOH] Ini adalah isi lengkap artikel berita contoh pertama.\n\n[CONTOH] Artikel ini juga dapat dicari menggunakan kata kunci seperti 'pengajian' atau 'contoh' pada halaman /berita.",
    gambar_sampul: null,
    tanggal_terbit: "2026-12-15T08:00:00+07:00",
    terbit: true,
  },
  {
    id: 2,
    judul: "[CONTOH] Laporan Kegiatan Sosial Kemasyarakatan",
    slug: "contoh-laporan-kegiatan-sosial",
    ringkasan: "[CONTOH] Ringkasan berita kedua yang menggambarkan laporan kegiatan sosial ranting.",
    isi: "[CONTOH] Ini adalah isi lengkap artikel berita contoh kedua tentang kegiatan sosial.\n\n[CONTOH] Ganti dengan liputan resmi dan foto berizin saat backend sudah aktif.",
    gambar_sampul: null,
    tanggal_terbit: "2026-12-10T09:30:00+07:00",
    terbit: true,
  },
  {
    id: 3,
    judul: "[CONTOH] Rapat Koordinasi Program Kerja Ranting",
    slug: "contoh-rapat-koordinasi-program",
    ringkasan: "[CONTOH] Ringkasan berita ketiga mengenai koordinasi pengurus dan penyusunan program kerja.",
    isi: "[CONTOH] Ini adalah isi lengkap artikel berita contoh ketiga mengenai rapat koordinasi.\n\n[CONTOH] Digunakan untuk menguji tampilan daftar berita tiga kolom di beranda.",
    gambar_sampul: null,
    tanggal_terbit: "2026-12-05T13:00:00+07:00",
    terbit: true,
  },
  {
    id: 4,
    judul: "[CONTOH] Silaturahmi Warga dan Jamaah Akhir Tahun",
    slug: "contoh-silaturahmi-akhir-tahun",
    ringkasan: "[CONTOH] Ringkasan berita keempat untuk keperluan pengujian paginasi halaman pertama.",
    isi: "[CONTOH] Isi artikel contoh keempat.\n\n[CONTOH] Membahas kegiatan silaturahmi antarwarga di lingkungan ranting.",
    gambar_sampul: null,
    tanggal_terbit: "2026-11-28T10:00:00+07:00",
    terbit: true,
  },
  {
    id: 5,
    judul: "[CONTOH] Kajian Tematik Keluarga Sakinah",
    slug: "contoh-kajian-keluarga-sakinah",
    ringkasan: "[CONTOH] Ringkasan berita kelima tentang kajian tematik untuk keluarga dan jamaah.",
    isi: "[CONTOH] Isi artikel contoh kelima.\n\n[CONTOH] Kata kunci pencarian: kajian, keluarga, jamaah.",
    gambar_sampul: null,
    tanggal_terbit: "2026-11-20T07:30:00+07:00",
    terbit: true,
  },
  {
    id: 6,
    judul: "[CONTOH] Persiapan Kegiatan Bakti Lingkungan",
    slug: "contoh-persiapan-bakti-lingkungan",
    ringkasan: "[CONTOH] Ringkasan berita keenam yang melengkapi halaman pertama paginasi (6 item).",
    isi: "[CONTOH] Isi artikel contoh keenam mengenai kerja bakti dan kepedulian lingkungan.",
    gambar_sampul: null,
    tanggal_terbit: "2026-11-12T08:00:00+07:00",
    terbit: true,
  },
  {
    id: 7,
    judul: "[CONTOH] Dokumentasi Pengajian Ahad Pagi (Halaman 2)",
    slug: "contoh-pengajian-ahad-halaman-2",
    ringkasan: "[CONTOH] Ringkasan berita ketujuh yang tampil pada halaman kedua untuk menguji paginasi.",
    isi: "[CONTOH] Artikel ini sengaja diletakkan di urutan ketujuh sehingga tampil di /berita?page=2.",
    gambar_sampul: null,
    tanggal_terbit: "2026-11-01T07:00:00+07:00",
    terbit: true,
  },
  {
    id: 8,
    judul: "[CONTOH] Catatan Kegiatan Remaja Masjid (Halaman 2)",
    slug: "contoh-kegiatan-remaja-halaman-2",
    ringkasan: "[CONTOH] Ringkasan berita kedelapan yang tampil pada halaman kedua paginasi.",
    isi: "[CONTOH] Artikel contoh kedelapan untuk memastikan navigasi halaman Sebelumnya dan Berikutnya berjalan baik.",
    gambar_sampul: null,
    tanggal_terbit: "2026-10-20T15:00:00+07:00",
    terbit: true,
  },
  {
    id: 9,
    judul: "[CONTOH] Draf Berita Internal (Belum Terbit)",
    slug: "contoh-draf-berita-internal",
    ringkasan: "[CONTOH] Contoh artikel berstatus draf yang tidak tampil di halaman publik.",
    isi: "[CONTOH] Artikel ini hanya muncul di dashboard /kelola sebagai pengujian status Draf vs Terbit.",
    gambar_sampul: null,
    tanggal_terbit: "2026-12-20T10:00:00+07:00",
    terbit: false,
  },
];

export const mockAgenda = [
  {
    id: 1,
    nama_kegiatan: "[CONTOH] Pengajian Rutin Bulanan",
    waktu_mulai: "2027-01-10T08:00:00+07:00",
    tempat: "[CONTOH] Gedung/Masjid Lokasi Kegiatan",
    keterangan: "[CONTOH] Terbuka untuk jamaah dan warga sekitar.",
  },
  {
    id: 2,
    nama_kegiatan: "[CONTOH] Musyawarah Koordinasi Pengurus",
    waktu_mulai: "2027-02-07T19:30:00+07:00",
    tempat: "[CONTOH] Sekretariat PRM Cemani",
    keterangan: "[CONTOH] Pembahasan jadwal kegiatan triwulan.",
  },
  {
    id: 3,
    nama_kegiatan: "[CONTOH] Kegiatan Bakti Sosial Warga",
    waktu_mulai: "2027-03-14T07:30:00+07:00",
    tempat: "[CONTOH] Lingkungan Ranting",
    keterangan: "[CONTOH] Agenda sosial contoh untuk pratinjau tampilan mendatang.",
  },
  {
    id: 4,
    nama_kegiatan: "[CONTOH] Pengajian Akbar Evaluasi Program",
    waktu_mulai: "2026-10-18T08:00:00+07:00",
    tempat: "[CONTOH] Halaman Masjid",
    keterangan: "[CONTOH] Contoh agenda yang sudah terlaksana.",
  },
  {
    id: 5,
    nama_kegiatan: "[CONTOH] Kerja Bakti Lingkungan Bersama",
    waktu_mulai: "2025-11-09T06:30:00+07:00",
    tempat: "[CONTOH] Sekitar Sekretariat",
    keterangan: "[CONTOH] Contoh riwayat kegiatan sebelumnya.",
  },
];

export const mockTautan = [
  { id: 1, nama: "PP Muhammadiyah", url: "https://muhammadiyah.or.id", urutan: 1 },
  { id: 2, nama: "Suara Muhammadiyah", url: "https://suaramuhammadiyah.id", urutan: 2 },
];

export const mockPesanAwal = [
  {
    id: 1,
    nama: "[CONTOH] Warga Pengirim 1",
    email: "warga1@example.com",
    subjek: "[CONTOH] Pertanyaan Jadwal Pengajian",
    pesan: "[CONTOH] Assalamu'alaikum, mohon informasi jadwal pengajian rutin bulan depan di lingkungan ranting.",
    waktu_kirim: "2026-12-22T09:15:00+07:00",
    sudah_dibaca: false,
  },
  {
    id: 2,
    nama: "[CONTOH] Warga Pengirim 2",
    email: "warga2@example.com",
    subjek: "[CONTOH] Ucapan Terima Kasih",
    pesan: "[CONTOH] Terima kasih atas penyelenggaraan kegiatan bakti sosial yang sangat bermanfaat bagi warga sekitar.",
    waktu_kirim: "2026-12-18T14:40:00+07:00",
    sudah_dibaca: true,
  },
];

function stripPublikBerita(item) {
  return {
    id: item.id,
    judul: item.judul,
    slug: item.slug,
    ringkasan: item.ringkasan,
    isi: item.isi,
    gambar_sampul: item.gambar_sampul,
    tanggal_terbit: item.tanggal_terbit,
  };
}

function getBeritaTerbit() {
  const sekarang = Date.now();
  return mockBeritaKelolaAwal
    .filter((b) => b.terbit && new Date(b.tanggal_terbit).getTime() <= sekarang)
    .sort((a, b) => new Date(b.tanggal_terbit).getTime() - new Date(a.tanggal_terbit).getTime());
}

/**
 * Mengambil data contoh berdasarkan path API (termasuk query string dan slug).
 * Mengembalikan null bila resource atau halaman tidak ditemukan (404).
 */
export function ambilMock(path) {
  const url = new URL(path, "http://mock.local");
  const pathname = url.pathname;
  const params = url.searchParams;

  if (pathname === "/api/profil/") return mockProfil;
  if (pathname === "/api/pengurus/") return mockPengurus;
  if (pathname === "/api/tautan/") return mockTautan;

  if (pathname === "/api/layanan/") return mockLayanan;
  const layananMatch = pathname.match(/^\/api\/layanan\/([^/]+)\/$/);
  if (layananMatch) {
    const slug = decodeURIComponent(layananMatch[1]);
    return mockLayanan.find((l) => l.slug === slug) || null;
  }

  if (pathname === "/api/berita/") {
    const search = (params.get("search") || "").trim().toLowerCase();
    const rawPage = params.get("page") || "1";
    const page = Number(rawPage);
    if (!Number.isInteger(page) || page < 1) return null;

    let items = getBeritaTerbit();
    if (search) {
      items = items.filter(
        (b) =>
          b.judul.toLowerCase().includes(search) ||
          b.isi.toLowerCase().includes(search)
      );
    }

    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE_BERITA));
    if (page > totalPages) return null;

    const start = (page - 1) * PAGE_SIZE_BERITA;
    const results = items.slice(start, start + PAGE_SIZE_BERITA).map(stripPublikBerita);

    const buildPageUrl = (targetPage) => {
      const nextParams = new URLSearchParams();
      if (search) nextParams.set("search", params.get("search"));
      if (targetPage > 1) nextParams.set("page", String(targetPage));
      const qs = nextParams.toString();
      return `/api/berita/${qs ? `?${qs}` : ""}`;
    };

    return {
      count: total,
      next: page < totalPages ? buildPageUrl(page + 1) : null,
      previous: page > 1 ? buildPageUrl(page - 1) : null,
      results,
    };
  }

  const beritaMatch = pathname.match(/^\/api\/berita\/([^/]+)\/$/);
  if (beritaMatch) {
    const slug = decodeURIComponent(beritaMatch[1]);
    const item = getBeritaTerbit().find((b) => b.slug === slug);
    return item ? stripPublikBerita(item) : null;
  }

  if (pathname === "/api/agenda/") {
    const waktu = params.get("waktu");
    const sekarang = Date.now();
    if (waktu === "akan-datang") {
      return mockAgenda
        .filter((a) => new Date(a.waktu_mulai).getTime() >= sekarang)
        .sort((a, b) => new Date(a.waktu_mulai).getTime() - new Date(b.waktu_mulai).getTime());
    }
    if (waktu === "selesai") {
      return mockAgenda
        .filter((a) => new Date(a.waktu_mulai).getTime() < sekarang)
        .sort((a, b) => new Date(b.waktu_mulai).getTime() - new Date(a.waktu_mulai).getTime());
    }
    return [...mockAgenda].sort(
      (a, b) => new Date(a.waktu_mulai).getTime() - new Date(b.waktu_mulai).getTime()
    );
  }

  return null;
}
