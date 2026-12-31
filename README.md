# Website PRM Cemani

Website Pimpinan Ranting Muhammadiyah (PRM) Cemani, dibuat dengan Django REST Framework dan Next.js untuk Tugas 2 Pemrograman Web berbasis Framework (TIF1336).

> Website ini dibuat untuk tugas kuliah, **bukan website resmi** PRM Cemani.

| Bagian | URL |
|---|---|
| Website | https://prm-cemani.andreansyah12.my.id |
| API | https://api.prm-cemani.andreansyah12.my.id |
| Dokumentasi API (Swagger) | https://api.prm-cemani.andreansyah12.my.id/api/docs/ |

Server API memakai paket gratis yang tidur saat tidak diakses, jadi pembukaan pertama bisa memakan waktu sekitar 1 menit.

## Anggota dan kontribusi

| Nama | NIM | Kontribusi |
|---|---|---|
| Fahreza Andreansyah | L200240197 | Proyek Django, model, admin, API publik dan kelola, login JWT, test, `seed_data`, Docker backend dan `compose.yaml`, deployment backend, domain dan DNS. Di frontend: posisi Penasehat, favicon, percabangan Majelis, pemisahan Layanan dan Program |
| Arifin Setya Nugroho | L200240193 | Proyek Next.js, semua halaman publik, halaman masuk dan dashboard kelola, gaya tampilan dan ikon, layar memuat, footer, bagan pengurus, Dockerfile dan dokumentasi frontend, deployment frontend |

## Objek yang dipilih

| Keterangan | Isi |
|---|---|
| Nama | Pimpinan Ranting Muhammadiyah (PRM) Cemani |
| Jenis | PRM |
| Wilayah | Desa Cemani, Kecamatan Grogol, Kabupaten Sukoharjo |
| Organisasi induk | Pimpinan Cabang Muhammadiyah (PCM) Grogol |

### Sumber data

| Data | Sumber | Tanggal diambil |
|---|---|---|
| Susunan pimpinan, Penasehat, dan Majelis | SK PCM Grogol Nomor 016/KEP/III.0/D/2023, ditetapkan 24 November 2023 | 28 Desember 2026 |
| Alamat dan telepon sekretariat | Kop surat PRM Cemani | 28 Desember 2026 |
| Sejarah kepemimpinan dan visi | Keterangan pengurus PRM Cemani | 28 Desember 2026 |
| Layanan, program, dan jadwal kegiatan | Keterangan pengurus PRM Cemani | 28 Desember 2026 |
| Misi | Disusun kelompok berdasarkan kegiatan PRM, menunggu persetujuan pengurus | 28 Desember 2026 |
| Berita dan foto kegiatan 27 April 2026 | ISI_SUMBER_FOTO | 28 Desember 2026 |
| Logo Muhammadiyah | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Muhammadiyah.svg), tanpa diubah | 28 Desember 2026 |

Data yang belum didapat, seperti jam layanan dan foto pengurus, dibiarkan kosong atau ditulis "Belum tersedia".

### Izin

Izin pembuatan website diberikan oleh **H. Jamil Kasiman, S.E., M.Si.** (Ketua PRM Cemani) pada 1 Desember 2026. Bukti izin tidak disimpan di repositori ini. Nomor telepon pribadi, alamat rumah, dan NBM pengurus tidak ditampilkan.

### Kode yang dipakai ulang

Tidak ada kode yang dipakai ulang dari Tugas 1.

## Arsitektur

```mermaid
flowchart TD
    B["Browser pengunjung dan pengurus"]
    F["Frontend: Next.js di Vercel<br/>prm-cemani.andreansyah12.my.id"]
    A["Backend: Django REST Framework di Render<br/>api.prm-cemani.andreansyah12.my.id"]
    D[("Database: PostgreSQL di Supabase")]
    M[("Gambar: Cloudflare R2<br/>media-prm.andreansyah12.my.id")]
    B -->|HTTPS| F
    F -->|JSON| A
    B -->|"Formulir kontak dan dashboard"| A
    A --> D
    A -->|Unggah gambar| M
    B -->|Memuat gambar| M
```

| Komponen | Platform | Alasan |
|---|---|---|
| Frontend | Vercel | Mendukung Next.js secara langsung, gratis, HTTPS otomatis |
| Backend | Render | Menjalankan Django dengan Gunicorn, terhubung ke GitHub, gratis |
| Database | Supabase (PostgreSQL) | Gratis, dan database gratis Render hanya berumur terbatas |
| Gambar | Cloudflare R2 | Kompatibel S3, mendukung domain sendiri, gambar tetap ada setelah redeploy |

Struktur folder:

```text
backend/       API Django dan panel admin
frontend/      Website Next.js
compose.yaml   Menjalankan database, API, dan website sekaligus
```

## Menjalankan dengan Docker

Butuh Docker Desktop. File `.env` tidak perlu dibuat.

```bash
git clone https://github.com/fahrezaandreansyah-197/website-prmcemani.git
cd website-prmcemani
docker compose up --build
```

Setelah semua service menyala, buka terminal kedua di folder yang sama untuk mengisi data dan membuat akun admin:

```bash
docker compose exec api python manage.py seed_data
docker compose exec api python manage.py createsuperuser
```

| Bagian | Alamat |
|---|---|
| Website | http://localhost:3000 |
| Dokumentasi API | http://localhost:8000/api/docs/ |
| Admin Django | http://localhost:8000/admin/ |

Hentikan dengan `docker compose down`. Tambahkan `-v` untuk ikut menghapus database dan gambar lokal.

## Menjalankan tanpa Docker

Butuh Python 3.12 ke atas, [uv](https://docs.astral.sh/uv/), dan Node.js 22.

**Backend**

```bash
cd backend
cp .env.example .env
uv sync
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py runserver
```

`DATABASE_URL` yang kosong berarti memakai SQLite di laptop.

**Frontend**, di terminal lain:

```bash
cd frontend
cp .env.example .env.local
```

Isi `NEXT_PUBLIC_API_URL=http://localhost:8000` di `.env.local`, lalu:

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

**Test backend**

```bash
cd backend
uv run python manage.py test
```

## Endpoint API

| Method dan URL | Fungsi | Akses |
|---|---|---|
| `GET /api/profil/` | Profil organisasi | Publik |
| `GET /api/pengurus/` | Daftar pengurus | Publik |
| `GET /api/layanan/`, `/api/layanan/{slug}/` | Daftar dan detail layanan | Publik |
| `GET /api/berita/`, `/api/berita/{slug}/` | Berita terbit, 6 per halaman, pencarian `?search=` | Publik |
| `GET /api/agenda/?waktu=` | Agenda akan datang atau selesai | Publik |
| `GET /api/tautan/` | Tautan terkait | Publik |
| `POST /api/pesan/` | Kirim pesan, maksimal 5 per jam | Publik |
| `POST /api/auth/token/`, `/api/auth/token/refresh/` | Login dan perpanjang token | Publik |
| `/api/kelola/berita/` | Tambah, ubah, hapus berita dan unggah gambar | Staf |
| `/api/kelola/pesan/`, `/api/kelola/pesan/{id}/baca/` | Lihat pesan dan tandai dibaca | Staf |
| `GET /api/schema/`, `/api/docs/` | Skema OpenAPI dan Swagger UI | Publik |

## Domain dan DNS

Domain `andreansyah12.my.id` didaftarkan di **Exabytes** dan DNS-nya dikelola di **Cloudflare**.

| Tipe | Nama | Tujuan | Fungsi |
|---|---|---|---|
| CNAME | `prm-cemani` | `73330a0fd0a2ccbe.vercel-dns-017.com` | Frontend di Vercel |
| TXT | `_vercel` | `vc-domain-verify=...` | Bukti kepemilikan domain untuk Vercel |
| CNAME | `api.prm-cemani` | `prm-cemani-api.onrender.com` | API di Render |
| R2 (custom domain) | `media-prm` | Bucket `prm-cemani-media` | Gambar |

## Environment variable

Contohnya ada di [`backend/.env.example`](backend/.env.example) dan [`frontend/.env.example`](frontend/.env.example). Nilai rahasia hanya disimpan di dashboard platform.

**Backend**

| Variabel | Fungsi |
|---|---|
| `SECRET_KEY` | Kunci rahasia Django, wajib diisi jika `DEBUG=False` |
| `DEBUG` | `False` di produksi |
| `ALLOWED_HOSTS` | Domain API yang diizinkan |
| `CSRF_TRUSTED_ORIGINS` | Alamat API untuk login admin |
| `CORS_ALLOWED_ORIGINS` | Alamat frontend yang boleh memanggil API |
| `DATABASE_URL` | Alamat PostgreSQL, kosong berarti SQLite |
| `AWS_STORAGE_BUCKET_NAME`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_S3_ENDPOINT_URL`, `AWS_S3_REGION_NAME`, `AWS_S3_CUSTOM_DOMAIN` | Sambungan ke Cloudflare R2, kosong berarti gambar disimpan lokal |

**Frontend**

| Variabel | Fungsi |
|---|---|
| `NEXT_PUBLIC_API_URL` | Alamat API untuk browser. Ditanam saat build, jadi perlu build ulang jika diubah |
| `API_INTERNAL_URL` | Alamat API untuk server Next.js, hanya dipakai di Docker |

## Penyimpanan token

- **Tempat:** token akses (berlaku 1 jam) dan token perpanjangan (1 hari) disimpan di `localStorage` browser, lalu dikirim lewat header `Authorization: Bearer`.
- **Risiko:** jika ada skrip berbahaya yang berhasil disisipkan ke halaman (XSS), skrip itu bisa membaca token.
- **Pengurangan risiko:** teks dari API selalu di-escape oleh React tanpa `dangerouslySetInnerHTML`, umur token akses singkat, dan tombol Keluar menghapus semua token. Backend juga tetap memeriksa status staf di setiap request kelola.
- **Saat kedaluwarsa:** jika API membalas 401, frontend memperbarui token akses sekali lalu mengulang request. Jika gagal, token dihapus dan pengguna diarahkan ke `/masuk`.

## Akun demo

Akun demo staf untuk penilaian dikirim terpisah kepada dosen dan tidak disimpan di repositori ini.

## Atribusi

Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
