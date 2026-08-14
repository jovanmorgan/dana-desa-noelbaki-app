import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Copy, Check, Fingerprint, Trash2, Loader2 } from "lucide-react";
import { getClientId } from "../lib/idClient.js";
import { checkId, registerId, listIds, removeId } from "../lib/sheetApi.js";
import "../styles/daftarid.css";

// Halaman ini adalah alat bantu (tidak wajib dipakai publik) untuk melihat ID
// perangkat sendiri dan mendaftarkannya ke Google Sheet. Cocok dipakai oleh
// Admin saat menyiapkan akses untuk staf desa, atau oleh warga yang diminta
// mengirim ID-nya sendiri untuk didaftarkan.
export default function DaftarId() {
  const clientId = getClientId();

  const [keterangan, setKeterangan] = useState("");
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const [allowed, setAllowed] = useState(null); // null = belum tahu
  const [items, setItems] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");

  async function refresh() {
    setLoadingList(true);
    setLoadError("");
    try {
      const [checkRes, listRes] = await Promise.all([checkId(clientId), listIds()]);
      setAllowed(checkRes.ok ? checkRes.allowed : false);
      setItems(listRes.ok ? listRes.items : []);
    } catch (err) {
      setLoadError(err.message || "Gagal memuat data dari server.");
    } finally {
      setLoadingList(false);
    }
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleCopy() {
    navigator.clipboard?.writeText(clientId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function handleRegister(e) {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");
    try {
      const result = await registerId(clientId, keterangan);
      setMessage(result.message);
      setKeterangan("");
      if (result.ok) await refresh();
    } catch (err) {
      setMessage(err.message || "Gagal mendaftarkan ID.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRemove(id) {
    try {
      await removeId(id);
      await refresh();
    } catch (err) {
      setMessage(err.message || "Gagal menghapus ID.");
    }
  }

  return (
    <div className="daftarid">
      <div className="daftarid__card">
        <div className="daftarid__icon">
          <Fingerprint size={26} />
        </div>
        <h1>Pendaftaran ID Akses</h1>
        <p className="daftarid__sub">
          Halaman ini menampilkan ID unik perangkat/browser yang sedang Anda
          gunakan. Daftarkan ID ini agar diizinkan membuka halaman login.
          Data disimpan di server (Google Sheets).
        </p>

        <div className="daftarid__idbox">
          <span>{clientId}</span>
          <button type="button" onClick={handleCopy} aria-label="Salin ID">
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>

        {loadError && <p className="daftarid__error">{loadError}</p>}

        {loadingList ? (
          <div className="daftarid__status">
            <Loader2 size={16} className="daftarid__spin" /> Memeriksa status ID…
          </div>
        ) : allowed ? (
          <div className="daftarid__status daftarid__status--ok">
            <ShieldCheck size={16} /> ID ini sudah terdaftar dan boleh login.
          </div>
        ) : (
          <form onSubmit={handleRegister} className="daftarid__form">
            <input
              type="text"
              placeholder="Nama/keterangan (opsional)"
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              disabled={submitting}
            />
            <button type="submit" disabled={submitting}>
              {submitting ? "Mendaftarkan…" : "Daftarkan ID Ini"}
            </button>
          </form>
        )}

        {message && <p className="daftarid__message">{message}</p>}

        <p className="daftarid__back">
          <Link to="/login">Ke halaman login →</Link>
        </p>

        <hr />

        <h2>ID Terdaftar</h2>
        {loadingList ? (
          <p className="daftarid__empty">Memuat daftar ID…</p>
        ) : items.length === 0 ? (
          <p className="daftarid__empty">Belum ada ID terdaftar.</p>
        ) : (
          <ul className="daftarid__list">
            {items.map((d) => (
              <li key={d.id}>
                <div>
                  <strong>{d.keterangan || "Tanpa keterangan"}</strong>
                  <span className="daftarid__listid">{d.id}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(d.id)}
                  aria-label={`Hapus ${d.keterangan || d.id}`}
                >
                  <Trash2 size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
