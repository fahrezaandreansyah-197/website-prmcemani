"""Mengisi data website. Jalankan: uv run python manage.py seed_data

Sumber susunan pengurus: SK Pimpinan Cabang Muhammadiyah Grogol
Nomor 016/KEP/III.0/D/2023, ditetapkan 24 November 2023.
"""
from datetime import datetime
from pathlib import Path

from django.core.files import File
from django.core.management.base import BaseCommand, CommandError
from django.db import connection, transaction

from website.models import Agenda, Berita, Layanan, Pengurus, Profil, Tautan

DATA_ASLI = True

# Simpan file gambar di folder "seed_gambar" di samping file ini,
# lalu tulis nama filenya pada kunci "gambar" (boleh dikosongkan).
FOLDER_GAMBAR = Path(__file__).parent / "seed_gambar"

PROFIL = {
    "nama": "Pimpinan Ranting Muhammadiyah Cemani",
    "nama_singkat": "PRM Cemani",
    "jenis": "prm",
    "organisasi_induk": "PCM Grogol",
    "alamat": "Jl. Kademangan I No. 137, Cemani, Grogol, Sukoharjo 57552",
    "telepon": "(0271) 721503",
    "tentang": (
        "Pimpinan Ranting Muhammadiyah (PRM) Cemani adalah pimpinan Muhammadiyah "
        "tingkat ranting di Desa Cemani, Kecamatan Grogol, Kabupaten Sukoharjo, "
        "di bawah Pimpinan Cabang Muhammadiyah (PCM) Grogol.\n\n"
        "Kegiatan PRM Cemani meliputi pengajian, pendidikan anak usia dini melalui "
        "KB dan TK Ummahat 'Aisyiyah, pelayanan keanggotaan dan E-KTAM, rekomendasi "
        "keringanan biaya sekolah, serta santunan dan bakti sosial."
    ),
    "sejarah": (
        "Kepengurusan awal PRM Cemani berlangsung pada tahun 1985–2000, dengan "
        "H. Ajid Farkhani sebagai ketua, Moh. Kosdi sebagai sekretaris, dan "
        "Darussalam sebagai bendahara.\n\n"
        "Pada periode 2001–2006, H. Ahmad Djazim Djuairi menjabat sebagai ketua, "
        "Moh. Kosdi sebagai sekretaris, serta H. Sambodo dan H. Suratman sebagai "
        "bendahara.\n\n"
        "Periode 2007–2014 dipimpin oleh Moh. Kosdi sebagai ketua, dengan "
        "Arkanuddin sebagai sekretaris dan Muslimin sebagai bendahara.\n\n"
        "Pada periode 2015–2020, Muryanto menjabat sebagai ketua, Abdul Mutolib, "
        "S.Ag. sebagai sekretaris, dan Suraji Suryo P., M.M. sebagai bendahara.\n\n"
        "Saat ini PRM Cemani diketuai oleh H. Jamil Kasiman, S.E., M.Si., dengan "
        "DR. Suranto, M.Pd. sebagai sekretaris dan H. Mulyono, S.E. sebagai bendahara."
    ),
    "visi": "Memajukan Cemani, Mencerahkan Semesta.",
    "misi": (
        "Membina warga Muhammadiyah di Cemani.\n"
        "Menyelenggarakan pengajian dan dakwah.\n"
        "Memajukan pendidikan anak usia dini.\n"
        "Menyantuni anak yatim piatu dan membantu warga kurang mampu."
    ),
    "gambar": "Muhammadiyah.webp",
}

PERIODE = "2022–2027"

SUSUNAN = [
    ("Penasehat", ["H. M. Muh. Djufri", "H. Ahmad Djazim Djuairi", "Murjanto"]),
    ("Ketua", ["H. Jamil Kasiman, S.E., M.Si."]),
    ("Wakil Ketua 1", ["H. Kateni, S.Ag."]),
    ("Wakil Ketua 2", ["Sigid Basuki, S.T."]),
    ("Sekretaris", ["DR. Suranto, M.Pd."]),
    ("Wakil Sekretaris 1", ["Dudi Budi Astoko, M.Pd."]),
    ("Wakil Sekretaris 2", ["Riyadi, A.Md."]),
    ("Bendahara", ["H. Mulyono, S.E."]),
    ("Wakil Bendahara", ["H. Mulyadi"]),
    # Nama pertama tiap majelis di SK adalah ketua, sisanya anggota
    ("Ketua Majelis Tarjih & Tabligh", ["Ustadz Busroni, S.Ag."]),
    ("Anggota Majelis Tarjih & Tabligh", [
        "H. Abdullah Muhammad Husein", "Hawin Murtadlo, S.Ag.", "H. Maryoto",
    ]),
    ("Ketua Majelis Kader dan Pemberdayaan Ranting", ["Twedi Andrianto, S.S."]),
    ("Anggota Majelis Kader dan Pemberdayaan Ranting", [
        "H. Muhamad Abduh Fahmi", "H. Wawan Arif Andriyanto, S.E., M.M.",
        "Supriyono", "H. Ahmad Basri Setianto, S.Si., M.Pd.",
    ]),
    ("Ketua Majelis Waqaf dan ZIS", ["H. Suraji, S.P., S.H., M.M."]),
    ("Anggota Majelis Waqaf dan ZIS", [
        "Drs. H. Zaenal Abidin, M.Hum.", "Aris Tri Wibowo, S.T.",
        "Sukiman H. P.", "Sri Purwanto, S.Psi.",
    ]),
    ("Ketua Majelis Ekonomi dan Kewirausahaan", ["Drs. H. Affandi Musthofa"]),
    ("Anggota Majelis Ekonomi dan Kewirausahaan", [
        "H. Muhammad Soni", "Kamto", "H. Muh. Idris", "Bangun Mulya Wijaya",
    ]),
    ("Ketua Majelis Pendidikan", ["Drs. H. Priyono, M.Pd."]),
    ("Anggota Majelis Pendidikan", ["Drs. Joko Sutarso, S.E., M.Si.", "Drs. Sudjo"]),
]

PENGURUS = [
    {"nama": nama, "jabatan": jabatan, "periode": PERIODE, "urutan": urutan, "gambar": ""}
    for urutan, (jabatan, nama) in enumerate(
        ((j, n) for j, daftar in SUSUNAN for n in daftar), start=1
    )
]

LAYANAN = [
    {"urutan": 1, "nama": "Pendaftaran Anggota Baru",
     "ringkasan": "Pendaftaran anggota Muhammadiyah, 'Aisyiyah, dan Pemuda Muhammadiyah."},
    {"urutan": 2, "nama": "Kartu Anggota (E-KTAM)",
     "ringkasan": "Pembuatan kartu anggota elektronik Muhammadiyah."},
    {"urutan": 3, "nama": "Rekomendasi Keringanan Biaya Sekolah",
     "ringkasan": "Surat rekomendasi keringanan biaya atau dispensasi SPP bagi warga kurang mampu."},
    {"urutan": 10, "nama": "KB dan TK Ummahat 'Aisyiyah",
     "ringkasan": "Pendidikan anak usia dini melalui Kelompok Bermain dan Taman Kanak-Kanak."},
    {"urutan": 11, "nama": "Santunan Yatim Piatu",
     "ringkasan": "Santunan dan bantuan sosial untuk anak yatim piatu."},
    {"urutan": 12, "nama": "Pengajian Akbar",
     "ringkasan": "Pengajian rutin setiap 4 bulan sekali disertai kegiatan sosial."},
]

BERITA = [
    {
        "judul": "Mahasiswa Ikuti Kegiatan Kemuhammadiyahan di PRM Cemani",
        "tanggal_terbit": "2026-04-27T07:00:00+07:00",
        "ringkasan": "kegiatan Kemuhammadiyahan di PRM Cemani pada 27 April hingga 20 Juni 2026.",
        "isi": """kegiatan Kemuhammadiyahan di PRM Cemani pada 27 April hingga 20 Juni 2026.""",
        "gambar": "Kegiatan.jpeg",
    },
]
AGENDA = [
    {
        "nama_kegiatan": "Rapat Koordinasi dan Pengajian Rutin PRM Cemani",
        "waktu_mulai": "2027-01-12T07:00:00+07:00",
        "tempat": "Balai Muhammadiyah",
        "keterangan": "Kegiatan bulanan Majelis Tarjih dan Tabligh yang dilaksanakan setiap Selasa pekan kedua.",
    },
    {
        "nama_kegiatan": "Kegiatan Kemuhammadiyahan di PRM Cemani",
        "waktu_mulai": "2026-04-27T07:00:00+07:00",
        "tempat": "Cemani",
        "keterangan": "kegiatan Kemuhammadiyahan di PRM Cemani.",
    },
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