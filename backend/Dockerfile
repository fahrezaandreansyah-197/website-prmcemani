FROM python:3.14-slim

RUN pip install --no-cache-dir uv==0.11.32

WORKDIR /app
ENV PYTHONUNBUFFERED=1 \
    UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    UV_PYTHON_DOWNLOADS=never

# Dependensi dulu, agar lapisan ini dipakai ulang kalau hanya kode yang berubah
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev

# "uv run" di dalam container tidak perlu menyinkronkan ulang
ENV PATH="/app/.venv/bin:$PATH" \
    UV_NO_SYNC=1 \
    UV_CACHE_DIR=/tmp/uv-cache \
    PORT=8000

COPY . .
RUN SECRET_KEY_FILE=/tmp/kunci-build python manage.py collectstatic --noinput \
    && rm /tmp/kunci-build

# Jalankan sebagai user non-root
RUN useradd --create-home app && mkdir -p /app/media && chown app:app /app/media
USER app

EXPOSE 8000
CMD ["sh", "-c", "exec gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000}"]