import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getClientId } from "../lib/idClient.js";
import { checkId } from "../lib/sheetApi.js";
import "../styles/aksesgate.css";

/**
 * Membungkus halaman /login.
 *
 * Sebelum form login ditampilkan, ID klien perangkat ini dicek ke backend
 * (Google Sheets lewat Apps Script):
 *   - Kalau ID SUDAH ADA di sheet   -> tampilkan halaman Login.
 *   - Kalau ID BELUM ADA di sheet   -> arahkan ke /403 (reason=id).
 *   - Kalau server gagal dihubungi  -> arahkan ke /403 (reason=error),
 *     bukan dianggap otomatis lolos.
 */
export default function AksesGate({ children }) {
  const [status, setStatus] = useState("checking"); // checking | allowed | denied | error

  useEffect(() => {
    let active = true;
    checkId(getClientId())
      .then((res) => {
        if (!active) return;
        setStatus(res.ok && res.allowed ? "allowed" : "denied");
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);

  if (status === "checking") {
    return (
      <div className="aksesgate-loading">
        <div className="aksesgate-loading__spinner" />
        <p>Memeriksa akses…</p>
      </div>
    );
  }
  if (status === "error") {
    return <Navigate to="/403?reason=error" replace />;
  }
  if (status === "denied") {
    return <Navigate to="/403?reason=id" replace />;
  }
  return children;
}
