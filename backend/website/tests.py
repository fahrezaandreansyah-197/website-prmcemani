from datetime import timedelta

from django.core.cache import cache
from django.utils import timezone
from rest_framework.test import APITestCase

from .models import Berita, Pesan, Profil
from django.contrib.auth.models import User

class BeritaPublikTest(APITestCase):
    def test_draf_dan_masa_depan_tersembunyi(self):
        Berita.objects.create(judul="Draf", isi="x", terbit=False)
        Berita.objects.create(
            judul="Nanti", isi="x", terbit=True, tanggal_terbit=timezone.now() + timedelta(days=1)
        )
        self.assertEqual(self.client.get("/api/berita/").data["count"], 0)
        self.assertEqual(self.client.get("/api/berita/draf/").status_code, 404)

    def test_slug_tetap_unik(self):
        a = Berita.objects.create(judul="Sama", isi="x")
        b = Berita.objects.create(judul="Sama", isi="x")
        self.assertEqual([a.slug, b.slug], ["sama", "sama-2"])


class PesanTest(APITestCase):
    def setUp(self):
        cache.clear()  # reset hitungan throttle

    def test_pesan_valid_tersimpan(self):
        data = {"nama": "Uji", "email": "uji@example.com", "subjek": "Tes",
                "pesan": "Ini pesan percobaan yang cukup panjang."}
        self.assertEqual(self.client.post("/api/pesan/", data).status_code, 201)
        self.assertEqual(Pesan.objects.count(), 1)

    def test_pesan_terlalu_pendek_ditolak(self):
        data = {"nama": "Uji", "email": "uji@example.com", "subjek": "Tes", "pesan": "pendek"}
        respons = self.client.post("/api/pesan/", data)
        self.assertEqual(respons.status_code, 400)
        self.assertIn("pesan", respons.data)

class EndpointPublikTest(APITestCase):
    def test_semua_endpoint_publik_200(self):
        Profil.objects.create(nama="Uji", nama_singkat="Uji", jenis="prm", organisasi_induk="Uji")
        for url in ["/api/profil/", "/api/pengurus/", "/api/layanan/", "/api/berita/",
                    "/api/agenda/", "/api/tautan/"]:
            self.assertEqual(self.client.get(url).status_code, 200, url)


class KelolaTest(APITestCase):
    def setUp(self):
        User.objects.create_user("staf", password="sandi-uji-123", is_staff=True)
        User.objects.create_user("biasa", password="sandi-uji-123")

    def masuk(self, nama):
        respons = self.client.post("/api/auth/token/", {"username": nama, "password": "sandi-uji-123"})
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {respons.data['access']}")

    def test_tanpa_token_401(self):
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 401)

    def test_bukan_staf_403(self):
        self.masuk("biasa")
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 403)

    def test_staf_bisa_membuat_berita(self):
        self.masuk("staf")
        data = {"judul": "Berita uji", "isi": "Isi", "terbit": True}
        self.assertEqual(self.client.post("/api/kelola/berita/", data).status_code, 201)
        self.assertEqual(Berita.objects.count(), 1)

    def test_staf_bisa_tandai_pesan_dibaca(self):
        pesan = Pesan.objects.create(nama="A", email="a@example.com", subjek="S", pesan="P")
        self.masuk("staf")
        self.assertEqual(self.client.post(f"/api/kelola/pesan/{pesan.pk}/baca/").status_code, 200)
        pesan.refresh_from_db()
        self.assertTrue(pesan.sudah_dibaca)