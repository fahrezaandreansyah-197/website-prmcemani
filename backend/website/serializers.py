from rest_framework import serializers

from .models import Agenda, Berita, Layanan, Pengurus, Pesan, Profil, Tautan


class ProfilSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profil
        exclude = ["id"]


class PengurusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pengurus
        fields = ["id", "nama", "jabatan", "periode", "foto", "urutan"]


class LayananSerializer(serializers.ModelSerializer):
    class Meta:
        model = Layanan
        fields = ["id", "nama", "slug", "ringkasan", "deskripsi", "gambar", "urutan"]


class BeritaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Berita
        fields = ["id", "judul", "slug", "ringkasan", "isi", "gambar_sampul", "tanggal_terbit"]


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = ["id", "nama_kegiatan", "waktu_mulai", "tempat", "keterangan"]


class TautanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tautan
        fields = ["id", "nama", "url", "urutan"]


class PesanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pesan
        fields = ["id", "nama", "email", "subjek", "pesan"]

    def validate_pesan(self, nilai):
        if len(nilai.strip()) < 20:
            raise serializers.ValidationError("Pesan minimal 20 karakter.")
        return nilai

class KelolaBeritaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Berita
        fields = ["id", "judul", "slug", "ringkasan", "isi", "gambar_sampul", "tanggal_terbit", "terbit"]
        read_only_fields = ["slug"]

    def validate_gambar_sampul(self, gambar):
        if gambar and gambar.size > 4 * 1024 * 1024:
            raise serializers.ValidationError("Ukuran gambar maksimal 4 MB.")
        return gambar

class KelolaPesanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pesan
        fields = ["id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca"]
        read_only_fields = fields