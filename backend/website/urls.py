from django.urls import include, path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register("pengurus", views.PengurusViewSet, basename="pengurus")
router.register("layanan", views.LayananViewSet, basename="layanan")
router.register("berita", views.BeritaViewSet, basename="berita")
router.register("agenda", views.AgendaViewSet, basename="agenda")
router.register("tautan", views.TautanViewSet, basename="tautan")
router.register("pesan", views.PesanViewSet, basename="pesan")

urlpatterns = [
    path("profil/", views.ProfilView.as_view(), name="profil"),
    path("", include(router.urls)),
]