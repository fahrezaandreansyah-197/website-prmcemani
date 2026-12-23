from django.db import models
from django.utils import timezone
from django.utils.text import slugify
# Create your models here.
def slug_unik(objek, teks):
    dasar = slugify(teks)[:200] or "tanpa-judul"
    slug, nomor = dasar, 2
    while type(objek).objects.filter(slug=slug).exclude(pk=objek.pk).exists():
        slug = f"{dasar}-{nomor}"
        nomor += 1
    return slug

class Profil(models.Model):
    class Jenis(models.TextChoices):
        PRM = "prm", "PRM"
        PENDIDIKAN = "pendidikan", "AUM pendidikan"
        KESEHATAN = "kesehatan", "AUM kesehatan"
        SOSIAL = "sosial", "AUM sosial"
        EKONOMI = "ekonomi", "AUM ekonomi"
        LAINNYA = "lainnya", "AUM lainnya"

    nama = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=50)
    jenis = models.CharField(max_length=20, choices=Jenis.choices)
    organisasi_induk = models.CharField(max_length=150)
    tagline = models.CharField(max_length=200, blank=True)
    tentang = models.TextField(blank=True)
    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True, help_text="Satu misi per baris")
    alamat = models.TextField(blank=True)
    telepon = models.CharField(max_length=50, blank=True)
    email = models.EmailField(blank=True)
    jam_layanan = models.CharField(max_length=150, blank=True)
    gambar_hero = models.ImageField(upload_to="profil/", blank=True)
    angka_1_label = models.CharField(max_length=60, blank=True)
    angka_1_nilai = models.CharField(max_length=30, blank=True)
    angka_2_label = models.CharField(max_length=60, blank=True)
    angka_2_nilai = models.CharField(max_length=30, blank=True)
    angka_3_label = models.CharField(max_length=60, blank=True)
    angka_3_nilai = models.CharField(max_length=30, blank=True)

    class Meta:
        verbose_name_plural = "profil"

    def __str__(self):
        return self.nama

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=100)
    periode = models.CharField(max_length=30, blank=True)
    foto = models.ImageField(upload_to="pengurus/", blank=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "pengurus"

    def __str__(self):
        return f"{self.nama} ({self.jabatan})"

class Layanan(models.Model):
    nama = models.CharField(max_length=150)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300, blank=True)
    deskripsi = models.TextField(blank=True)
    gambar = models.ImageField(upload_to="layanan/", blank=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "layanan"

    def __str__(self):
        return self.nama

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slug_unik(self, self.nama)
        super().save(*args, **kwargs)

class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        return self.filter(terbit=True, tanggal_terbit__lte=timezone.now())


class Berita(models.Model):
    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300, blank=True)
    isi = models.TextField()
    gambar_sampul = models.ImageField(upload_to="berita/", blank=True)
    tanggal_terbit = models.DateTimeField(default=timezone.now)
    terbit = models.BooleanField(default=False, help_text="Tidak dicentang = draf")

    objects = BeritaQuerySet.as_manager()

    class Meta:
        ordering = ["-tanggal_terbit"]
        verbose_name_plural = "berita"

    def __str__(self):
        return self.judul

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slug_unik(self, self.judul)
        super().save(*args, **kwargs)

class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=200)
    keterangan = models.TextField(blank=True)

    class Meta:
        ordering = ["waktu_mulai"]
        verbose_name_plural = "agenda"

    def __str__(self):
        return self.nama_kegiatan


class Pesan(models.Model):
    nama = models.CharField(max_length=100)
    email = models.EmailField()
    subjek = models.CharField(max_length=150)
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim"]
        verbose_name_plural = "pesan masuk"

    def __str__(self):
        return f"{self.subjek} - {self.nama}"


class Tautan(models.Model):
    nama = models.CharField(max_length=100)
    url = models.URLField()
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "tautan terkait"

    def __str__(self):
        return self.nama