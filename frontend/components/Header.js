"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconBuilding, IconClock, IconMenu, IconPhone, IconX } from "./Icons";

const MENU = [
  ["/", "Beranda"],
  ["/profil", "Profil"],
  ["/layanan", "Layanan"],
  ["/berita", "Berita"],
  ["/agenda", "Agenda"],
  ["/kontak", "Kontak"],
];

export default function Header({ nama, organisasiInduk, jamLayanan, telepon }) {
  const pathname = usePathname();
  const [terbuka, setTerbuka] = useState(false);

  const isAktif = (url) => {
    if (url === "/") return pathname === "/";
    return pathname === url || pathname.startsWith(`${url}/`);
  };

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="container top-bar-inner">
          <span className="top-bar-item">
            <IconBuilding size={13} />
            <span>{organisasiInduk || "Pimpinan Ranting Muhammadiyah"}</span>
          </span>
          {(jamLayanan || telepon) && (
            <span className="top-bar-item top-bar-right">
              {jamLayanan ? <IconClock size={13} /> : <IconPhone size={13} />}
              <span>{jamLayanan || telepon}</span>
            </span>
          )}
        </div>
      </div>

      <div className="container header-inner">
        <Link href="/" className="brand" onClick={() => setTerbuka(false)}>
          <img
            src="/logo.svg"
            alt="Logo Muhammadiyah"
            width={44}
            height={44}
            className="brand-logo"
          />
          <span className="brand-text">
            <strong>{nama}</strong>
            <small>Pimpinan Ranting Muhammadiyah</small>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={terbuka}
          aria-controls="nav-utama"
          aria-label={terbuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
          onClick={() => setTerbuka((v) => !v)}
        >
          {terbuka ? <IconX size={20} /> : <IconMenu size={20} />}
        </button>

        <nav
          id="nav-utama"
          className={`main-nav${terbuka ? " is-open" : ""}`}
          aria-label="Navigasi utama"
        >
          {MENU.map(([url, label]) => (
            <Link
              key={url}
              href={url}
              className={`nav-link${isAktif(url) ? " is-active" : ""}`}
              aria-current={isAktif(url) ? "page" : undefined}
              onClick={() => setTerbuka(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
