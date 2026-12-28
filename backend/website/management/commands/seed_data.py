"""Mengisi data website. Jalankan: uv run python manage.py seed_data --contoh

PENTING: isi di bawah masih CONTOH. Sebelum dipakai di website online, ganti
dengan data asli (catat sumbernya di README), lalu ubah DATA_ASLI menjadi True.
"""
from datetime import datetime
from pathlib import Path

from django.core.files import File
from django.core.management.base import BaseCommand, CommandError
from django.db import connection, transaction

from website.models import Agenda, Berita, Layanan, Pengurus, Profil, Tautan

DATA_ASLI = False

# Simpan file gambar di folder "seed_gambar" di samping file ini,
# lalu tulis nama filenya pada kunci "gambar" (boleh dikosongkan).
FOLDER_GAMBAR = Path(__file__).parent / "seed_gambar"

PROFIL = {
    "nama": "Pimpinan Ranting Muhammadiyah Cemani",
    "nama_singkat": "PRM Cemani",
    "jenis": "prm",
    "organisasi_induk": "PCM Grogol",  # pastikan ke pengurus
    "tagline": "[CONTOH] Mencerahkan dan melayani warga Cemani.",
    "tentang": "[CONTOH] Gambaran singkat tentang ranting.",
    "sejarah": "[CONTOH] Sejarah singkat ranting.",
    "visi": "[CONTOH] Visi ranting.",
    "misi": "[CONTOH] Misi pertama\n[CONTOH] Misi kedua",
    "alamat": "",  # alamat sekretariat resmi
    "gambar": "",
}

PENGURUS = [
    {"nama": "[CONTOH] Nama Ketua", "jabatan": "Ketua", "urutan": 1, "gambar": ""},
    {"nama": "[CONTOH] Nama Sekretaris", "jabatan": "Sekretaris", "urutan": 2, "gambar": ""},
]

LAYANAN = [
    {"nama": "[CONTOH] Pengajian Rutin", "ringkasan": "Kajian keislaman berkala untuk warga.",
     "deskripsi": "Isi penjelasan kegiatan.", "urutan": 1, "gambar": ""},
    {"nama": "[CONTOH] Santunan Sosial", "ringkasan": "Bantuan bagi warga yang membutuhkan.",
     "deskripsi": "Isi penjelasan kegiatan.", "urutan": 2, "gambar": ""},
    {"nama": "[CONTOH] Pembinaan Remaja", "ringkasan": "Kegiatan positif untuk generasi muda.",
     "deskripsi": "Isi penjelasan kegiatan.", "urutan": 3, "gambar": ""},
]

BERITA = [
    {"judul": "[CONTOH] Pengajian rutin warga", "ringkasan": "Ringkasan singkat berita.",
     "isi": "Isi berita.", "tanggal_terbit": "2026-12-20T08:00:00+07:00", "gambar": ""},
    {"judul": "[CONTOH] Santunan untuk warga", "ringkasan": "Ringkasan singkat berita.",
     "isi": "Isi berita.", "tanggal_terbit": "2026-12-13T08:00:00+07:00", "gambar": ""},
]

AGENDA = [
    {"nama_kegiatan": "[CONTOH] Pengajian bulanan", "waktu_mulai": "2027-01-10T08:00:00+07:00",
     "tempat": "[CONTOH] Tempat kegiatan"},
    {"nama_kegiatan": "[CONTOH] Musyawarah pengurus", "waktu_mulai": "2027-02-07T19:30:00+07:00",
     "tempat": "[CONTOH] Tempat kegiatan"},
]

TAUTAN = [
    {"nama": "PP Muhammadiyah", "url": "https://muhammadiyah.or.id", "urutan": 1},
    {"nama": "Suara Muhammadiyah", "url": "https://suaramuhammadiyah.id", "urutan": 2},
]


def pasang_gambar(objek, kolom, nama_file):
    field = getattr(objek, kolom)
    if not nama_file or field:
        return
    lokasi = FOLDER_GAMBAR / nama_file
    if not lokasi.exists():
        raise CommandError(f"Gambar tidak ditemukan: {lokasi}")
    with lokasi.open("rb") as f:
        field.save(nama_file, File(f), save=True)


class Command(BaseCommand):
    help = "Mengisi data website. Data yang sudah ada tidak ditimpa."

    def add_arguments(self, parser):
        parser.add_argument("--contoh", action="store_true", help="izinkan mengisi data contoh")

    @transaction.atomic
    def handle(self, *args, **options):
        if not DATA_ASLI:
            if not options["contoh"]:
                raise CommandError("Data masih contoh. Tambahkan --contoh untuk uji coba di komputer.")
            host = connection.settings_dict.get("HOST") or ""
            if connection.vendor != "sqlite" and host not in ("", "localhost", "127.0.0.1", "db"):
                raise CommandError("Ditolak: data contoh tidak boleh masuk database online.")

        baru = 0

        def isi(model, kunci, data, kolom_gambar=None):
            nonlocal baru
            data = dict(data)
            gambar = data.pop("gambar", "")
            for nama in ("tanggal_terbit", "waktu_mulai"):
                if nama in data:
                    data[nama] = datetime.fromisoformat(data[nama])
            cari = {kunci: data.pop(kunci)}
            objek, dibuat = model.objects.get_or_create(**cari, defaults=data)
            baru += dibuat
            if kolom_gambar:
                pasang_gambar(objek, kolom_gambar, gambar)

        isi(Profil, "pk", {"pk": 1, **PROFIL}, "gambar_hero")
        for d in PENGURUS:
            isi(Pengurus, "nama", d, "foto")
        for d in LAYANAN:
            isi(Layanan, "nama", d, "gambar")
        for d in BERITA:
            isi(Berita, "judul", {**d, "terbit": True}, "gambar_sampul")
        for d in AGENDA:
            isi(Agenda, "nama_kegiatan", d)
        for d in TAUTAN:
            isi(Tautan, "nama", d)

        self.stdout.write(self.style.SUCCESS(f"Selesai. {baru} data baru ditambahkan."))