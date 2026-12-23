from django.utils import timezone
from drf_spectacular.utils import OpenApiParameter, extend_schema, extend_schema_view
from rest_framework import filters, mixins, viewsets
from rest_framework.exceptions import NotFound
from rest_framework.generics import RetrieveAPIView
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny
from rest_framework.throttling import ScopedRateThrottle

from .models import Agenda, Berita, Layanan, Pengurus, Pesan, Profil, Tautan
from .serializers import (
    AgendaSerializer,
    BeritaSerializer,
    LayananSerializer,
    PengurusSerializer,
    PesanSerializer,
    ProfilSerializer,
    TautanSerializer,
)

from rest_framework.decorators import action
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response

from .permissions import IsStaf
from .serializers import KelolaBeritaSerializer, KelolaPesanSerializer

class ProfilView(RetrieveAPIView):
    serializer_class = ProfilSerializer

    def get_object(self):
        profil = Profil.objects.first()
        if profil is None:
            raise NotFound("Profil belum diisi.")
        return profil


class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer


class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    lookup_field = "slug"


class BeritaPagination(PageNumberPagination):
    page_size = 6


class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = BeritaSerializer
    lookup_field = "slug"
    pagination_class = BeritaPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]

    def get_queryset(self):
        return Berita.objects.terbit()


@extend_schema_view(
    list=extend_schema(parameters=[OpenApiParameter("waktu", str, enum=["akan-datang", "selesai"])])
)
class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AgendaSerializer

    def get_queryset(self):
        data = Agenda.objects.all()
        waktu = self.request.query_params.get("waktu")
        if waktu == "akan-datang":
            return data.filter(waktu_mulai__gte=timezone.now()).order_by("waktu_mulai")
        if waktu == "selesai":
            return data.filter(waktu_mulai__lt=timezone.now()).order_by("-waktu_mulai")
        return data


class TautanViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tautan.objects.all()
    serializer_class = TautanSerializer


class PesanViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    queryset = Pesan.objects.all()
    serializer_class = PesanSerializer
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "pesan"

class KelolaBeritaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all()  # termasuk draf
    serializer_class = KelolaBeritaSerializer
    permission_classes = [IsStaf]
    parser_classes = [MultiPartParser, FormParser, JSONParser]


class KelolaPesanViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pesan.objects.all()
    serializer_class = KelolaPesanSerializer
    permission_classes = [IsStaf]

    @extend_schema(request=None)
    @action(detail=True, methods=["post"])
    def baca(self, request, pk=None):
        pesan = self.get_object()
        pesan.sudah_dibaca = True
        pesan.save(update_fields=["sudah_dibaca"])
        return Response(self.get_serializer(pesan).data)