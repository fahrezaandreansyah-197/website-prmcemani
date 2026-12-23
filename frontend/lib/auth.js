"use client";

// Helper autentikasi JWT di sisi klien (localStorage).
// Token dikirim lewat header Authorization: Bearer <access>.
import { API_URL, IS_MOCK } from "./api";

const KEY_ACCESS = "prm_access_token";
const KEY_REFRESH = "prm_refresh_token";
const KEY_USERNAME = "prm_username";
export const AUTH_CHANGE_EVENT = "prm-auth-change";

export class AuthError extends Error {
  constructor(message = "Sesi Anda telah berakhir. Silakan masuk kembali.") {
    super(message);
    this.name = "AuthError";
    this.status = 401;
  }
}

export class ForbiddenError extends Error {
  constructor(message = "Hanya pengurus (staf) yang boleh mengakses halaman ini.") {
    super(message);
    this.name = "ForbiddenError";
    this.status = 403;
  }
}

export class ApiValidationError extends Error {
  constructor(fields = {}, message = "Periksa kembali data yang dimasukkan.") {
    super(message);
    this.name = "ApiValidationError";
    this.status = 400;
    this.fields = fields;
  }
}

function hasWindow() {
  return typeof window !== "undefined";
}

function emitAuthChange() {
  if (hasWindow()) {
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}

export function getSession() {
  if (!hasWindow()) return { access: null, refresh: null, username: null };
  return {
    access: window.localStorage.getItem(KEY_ACCESS),
    refresh: window.localStorage.getItem(KEY_REFRESH),
    username: window.localStorage.getItem(KEY_USERNAME),
  };
}

export function isAuthenticated() {
  return Boolean(getSession().access);
}

export async function login(username, password) {
  const user = (username || "").trim();
  if (!user || !password) {
    throw new Error("Nama pengguna dan kata sandi wajib diisi.");
  }

  if (IS_MOCK) {
    window.localStorage.setItem(KEY_ACCESS, "mock-access-token");
    window.localStorage.setItem(KEY_REFRESH, "mock-refresh-token");
    window.localStorage.setItem(KEY_USERNAME, user);
    emitAuthChange();
    return { access: "mock-access-token", refresh: "mock-refresh-token", username: user };
  }

  const res = await fetch(`${API_URL}/api/auth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: user, password }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      data.detail || "Gagal masuk. Periksa kembali nama pengguna dan kata sandi."
    );
  }

  window.localStorage.setItem(KEY_ACCESS, data.access);
  window.localStorage.setItem(KEY_REFRESH, data.refresh);
  window.localStorage.setItem(KEY_USERNAME, user);
  emitAuthChange();
  return { ...data, username: user };
}

export function logout() {
  if (!hasWindow()) return;
  window.localStorage.removeItem(KEY_ACCESS);
  window.localStorage.removeItem(KEY_REFRESH);
  window.localStorage.removeItem(KEY_USERNAME);
  emitAuthChange();
}

export async function refreshAccessToken() {
  const { refresh } = getSession();
  if (!refresh) return null;
  if (IS_MOCK) return "mock-access-token";

  const res = await fetch(`${API_URL}/api/auth/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) return null;
  const data = await res.json().catch(() => ({}));
  if (!data.access) return null;

  window.localStorage.setItem(KEY_ACCESS, data.access);
  emitAuthChange();
  return data.access;
}

/**
 * Wrapper fetch untuk endpoint terproteksi JWT dengan auto-refresh sekali saat 401.
 * Tidak mengatur Content-Type jika body berupa FormData.
 */
export async function apiAuthFetch(path, options = {}, _retried = false) {
  const { access } = getSession();
  if (!access) throw new AuthError("Silakan masuk terlebih dahulu.");

  const headers = new Headers(options.headers || {});
  headers.set("Authorization", `Bearer ${access}`);
  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (res.status === 401 && !_retried) {
    const newAccess = await refreshAccessToken();
    if (newAccess) {
      return apiAuthFetch(path, options, true);
    }
    logout();
    throw new AuthError("Sesi Anda telah berakhir. Silakan masuk kembali.");
  }

  if (res.status === 401) {
    logout();
    throw new AuthError("Sesi Anda telah berakhir. Silakan masuk kembali.");
  }

  if (res.status === 403) {
    const data = await res.json().catch(() => ({}));
    throw new ForbiddenError(data.detail);
  }

  if (res.status === 400) {
    const data = await res.json().catch(() => ({}));
    throw new ApiValidationError(data, data.detail || "Periksa kembali data yang dimasukkan.");
  }

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.detail || `Permintaan gagal (${res.status}).`);
  }

  if (res.status === 204) return null;
  return res.json();
}
