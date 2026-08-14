// ============================================================================
// ID Klien (dulu disebut "Device ID").
// ----------------------------------------------------------------------------
// Setiap browser/perangkat perlu identitas unik & stabil. ID ini dibuat sekali
// lalu disimpan di localStorage perangkat itu sendiri — ini wajar, karena ID
// ini hanya "nomor pengenal" perangkat, bukan data rahasia.
//
// Yang menentukan boleh/tidaknya ID ini melanjutkan ke halaman /login BUKAN
// localStorage, melainkan hasil pengecekan ke backend (Google Apps Script
// yang membaca Google Sheet). Lihat src/lib/sheetApi.js.
// ============================================================================

const ID_KEY = "noelbaki_client_id";

function generateId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return "id-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/** Mengambil ID klien untuk perangkat/browser ini, membuat baru kalau belum ada. */
export function getClientId() {
  let id = window.localStorage.getItem(ID_KEY);
  if (!id) {
    id = generateId();
    window.localStorage.setItem(ID_KEY, id);
  }
  return id;
}
