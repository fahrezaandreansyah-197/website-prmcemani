from django.urls import include, path
from rest_framework.routers import DefaultRouter, SimpleRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from . import views

router = DefaultRouter()
router.register("pengurus", views.PengurusViewSet, basename="pengurus")
router.register("layanan", views.LayananViewSet, basename="layanan")
router.register("berita", views.BeritaViewSet, basename="berita")
router.register("agenda", views.AgendaViewSet, basename="agenda")
router.register("tautan", views.TautanViewSet, basename="tautan")
router.register("pesan", views.PesanViewSet, basename="pesan")

kelola = SimpleRouter()
kelola.register("berita", views.KelolaBeritaViewSet, basename="kelola-berita")
kelola.register("pesan", views.KelolaPesanViewSet, basename="kelola-pesan")

urlpatterns = [
    path("auth/token/", TokenObtainPairView.as_view(), name="token"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("kelola/", include(kelola.urls)),
    path("profil/", views.ProfilView.as_view(), name="profil"),
    path("", include(router.urls)),
]