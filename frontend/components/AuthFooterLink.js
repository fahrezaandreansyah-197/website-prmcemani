"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { AUTH_CHANGE_EVENT, isAuthenticated } from "@/lib/auth";

function subscribe(callback) {
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export default function AuthFooterLink() {
  const loggedIn = useSyncExternalStore(
    subscribe,
    () => isAuthenticated(),
    () => false
  );

  return (
    <Link href={loggedIn ? "/kelola" : "/masuk"} className="footer-auth-link">
      {loggedIn ? "Panel Kelola" : "Masuk Pengurus"}
    </Link>
  );
}
