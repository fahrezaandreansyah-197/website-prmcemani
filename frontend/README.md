# Frontend — Website PRM Cemani (Next.js App Router)

Frontend dibangun menggunakan **Next.js 16 (App Router, JavaScript, custom CSS tanpa Tailwind)**. Seluruh halaman publik dan panel pengurus (`/masuk` dan `/kelola`) telah disesuaikan dengan kontrak API Django + DRF pada folder `backend/`.

## Menjalankan di Laptop (Mode Pengembangan)

1. Masuk ke folder `frontend`:
   ```bash
   cd frontend
   ```
2. Pasang dependensi:
   ```bash
   npm install
   ```
3. Salin file contoh environment variable:
   ```bash
   cp .env.example .env.local
   ```
   *(Di Command Prompt Windows, gunakan `copy .env.example .env.local`.)*
4. Atur nilai di `.env.local`:
   - **Mode data contoh (tanpa backend):** biarkan `NEXT_PUBLIC_API_URL=` kosong. Frontend akan menggunakan data contoh berlabel `[CONTOH]` dari `lib/mock.js`, termasuk simulasi pencarian, paginasi, form `/kontak`, login `/masuk`, dan CRUD di `/kelola`.
   - **Terhubung ke backend Django lokal:** isi `NEXT_PUBLIC_API_URL=http://localhost:8000`.
5. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000`.

## Variabel Environment

Lihat `frontend/.env.example`:

| Variabel | Keterangan |
|---|---|
| `NEXT_PUBLIC_API_URL` | Alamat API untuk **browser** (tanpa garis miring di akhir), mis. `http://localhost:8000` atau `https://api.contoh.my.id`. Kosongkan untuk memakai data contoh. |
| `API_INTERNAL_URL` | Alamat API untuk **server Next.js** (Server Component). Hanya perlu diisi saat berjalan di Docker, mis. `http://api:8000`. |

> **Penting:** Variabel berawalan `NEXT_PUBLIC_*` ditanam saat proses `npm run build`. Jika nilainya diubah di dashboard platform deployment (Vercel/Render/Railway), lakukan **build ulang**.

## Build Docker

`frontend/Dockerfile` memakai *multi-stage build* dengan `output: "standalone"` dan berjalan sebagai user non-root (`nextjs`) pada port `3000`.

```bash
docker build --build-arg NEXT_PUBLIC_API_URL=http://localhost:8000 -t prm-cemani-web ./frontend
docker run -p 3000:3000 -e API_INTERNAL_URL=http://api:8000 prm-cemani-web
```

Saat dipanggil dari `compose.yaml`, kirim `NEXT_PUBLIC_API_URL` lewat `build.args` dan `API_INTERNAL_URL=http://api:8000` lewat `environment`.

## Daftar Halaman

| Path | Keterangan |
|---|---|
| `/` | Beranda: hero, 3 angka penting, 3 layanan, 3 berita terbaru, 3 agenda mendatang |
| `/profil` | Tentang, sejarah, visi, misi (daftar bernomor), susunan pengurus |
| `/layanan` & `/layanan/[slug]` | Daftar dan detail layanan/program |
| `/berita` & `/berita/[slug]` | Daftar berita dengan pencarian (`?q=`) dan paginasi 6 item/halaman (`?page=`), serta halaman detail |
| `/agenda` | Agenda mendatang dan agenda selesai (dipisah) |
| `/kontak` | Alamat, jam layanan, kontak resmi, dan formulir pesan ke `POST /api/pesan/` (validasi ≥ 20 karakter) |
| `/masuk` | Formulir login pengurus ke `POST /api/auth/token/` |
| `/kelola` | Dashboard pengurus: tabel berita (termasuk draf), CRUD + unggah gambar sampul (maks. 4 MB), daftar pesan masuk + tandai sudah dibaca, tombol keluar |

## Keamanan Penyimpanan Token JWT (Bagian B2)

- **Lokasi penyimpanan:** Token JWT (`access` dan `refresh`) serta `username` disimpan di `localStorage` browser (`prm_access_token`, `prm_refresh_token`, `prm_username`).
- **Cara pengiriman:** Setiap permintaan ke endpoint terproteksi (`/api/kelola/...`) mengirim token lewat header HTTP `Authorization: Bearer <access>`, **bukan** cookie, karena frontend dan backend dapat berada pada domain berbeda.
- **Risiko:** Penyimpanan di `localStorage` rentan terhadap serangan **XSS (Cross-Site Scripting)** — jika skrip berbahaya berhasil disuntikkan ke halaman, skrip tersebut dapat membaca token dari `localStorage`.
- **Mitigasi yang diterapkan:**
  - Frontend tidak menggunakan `dangerouslySetInnerHTML` sehingga seluruh teks API di-escape otomatis oleh React.
  - Endpoint kelola di backend tetap memverifikasi `is_staff=True` melalui custom permission class (`IsStaf`).
  - Masa berlaku `access` token dibuat singkat (1 jam di backend SimpleJWT).
  - Tombol **Keluar** langsung menghapus seluruh token dari `localStorage`.
- **Perilaku saat token kedaluwarsa:**
  1. Helper `apiAuthFetch` di `lib/auth.js` mendeteksi respons `401 Unauthorized`.
  2. Helper mencoba memperbarui token sekali lewat `POST /api/auth/token/refresh/` menggunakan `refresh` token.
  3. Jika refresh berhasil, `access` token diperbarui dan permintaan awal diulang secara otomatis.
  4. Jika refresh gagal (mis. `refresh` token juga kedaluwarsa), sesi dihapus (`logout()`) dan pengguna otomatis diarahkan ke `/masuk?alasan=kedaluwarsa` dengan pesan pemberitahuan.

## Lisensi & Atribusi

- Logo Muhammadiyah (`public/logo.svg`): K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi **CC BY-SA 4.0**.
