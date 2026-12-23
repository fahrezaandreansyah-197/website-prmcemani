from datetime import timedelta

from django.core.cache import cache
from django.utils import timezone
from rest_framework.test import APITestCase

from .models import Berita, Pesan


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