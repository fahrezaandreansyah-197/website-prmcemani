// Satu-satunya tempat frontend mengambil data publik dari backend.
import { notFound } from "next/navigation";
import { ambilMock } from "./mock";

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
export const IS_MOCK = !API_URL;
const INTERNAL = (process.env.API_INTERNAL_URL || API_URL).replace(/\/$/, "");

export async function ambil(path) {
  if (!API_URL) {
    const data = ambilMock(path);
    if (!data) notFound();
    return data;
  }
  const respons = await fetch(`${INTERNAL}${path}`, { cache: "no-store" });
  if (respons.status === 404) notFound();
  if (!respons.ok) throw new Error(`API error ${respons.status} untuk ${path}`);
  const teks = await respons.text();
  // Di Docker, URL gambar berawalan alamat internal. Ganti agar bisa dibuka browser.
  return JSON.parse(INTERNAL === API_URL ? teks : teks.replaceAll(INTERNAL, API_URL));
}

export function formatTanggal(iso) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso));
}

export function formatTanggalWaktu(iso) {
  if (!iso) return "";
  return (
    new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Jakarta",
    }).format(new Date(iso)) + " WIB"
  );
}

/**
 * Mengubah ISO string menjadi nilai input datetime-local (YYYY-MM-DDTHH:mm) dalam WIB.
 */
export function keDatetimeLocal(iso) {
  const date = iso ? new Date(iso) : new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }).formatToParts(date);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const hour = map.hour === "24" ? "00" : map.hour;
  return `${map.year}-${map.month}-${map.day}T${hour}:${map.minute}`;
}

/**
 * Mengubah nilai input datetime-local (WIB) menjadi ISO string dengan offset +07:00.
 */
export function dariDatetimeLocal(val) {
  if (!val) return new Date().toISOString();
  if (val.endsWith("Z") || /[+-]\d{2}:\d{2}$/.test(val)) return val;
  return val.length === 16 ? `${val}:00+07:00` : `${val}+07:00`;
}
