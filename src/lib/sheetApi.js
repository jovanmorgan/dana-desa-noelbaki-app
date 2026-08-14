// ============================================================================
// Klien untuk backend "Daftar ID yang Diizinkan" (Google Apps Script Web App)
// ============================================================================

const FALLBACK_URL =
  "https://script.google.com/macros/s/AKfycbwT3mQR-rn1TOmI4eS3gXw_6BPUUbhl2GY1Bbve_qkM30aU3Bh3dAga8IjC3apwUd1WSg/exec";

export const APPS_SCRIPT_URL =
  import.meta.env.VITE_APPS_SCRIPT_URL || FALLBACK_URL;

async function callApi(action, payload = {}) {
  if (!APPS_SCRIPT_URL) {
    throw new Error("APPS_SCRIPT_URL belum diisi dengan benar.");
  }

  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      redirect: "follow", // Mengikuti alur redirect 302 Google Apps Script
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({ action, ...payload }),
    });

    if (!response.ok) {
      throw new Error(`Gagal menghubungi server (status ${response.status}).`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Fetch Error:", error);
    throw new Error("Gagal terhubung ke server verifikasi.");
  }
}

/** Cek apakah sebuah ID sudah ada di Google Sheet. -> { ok, allowed } */
export function checkId(id) {
  // Sesuai GS: menggunakan parameter "deviceId"
  return callApi("check", { deviceId: id });
}

/** Mendaftarkan ID baru ke Google Sheet. -> { ok, message } */
export function registerId(id, keterangan) {
  // Sesuai GS: menggunakan parameter "deviceId" dan "name"
  return callApi("register", { deviceId: id, name: keterangan });
}

/** Mengambil seluruh daftar ID terdaftar. -> { ok, items: [...] } */
export async function listIds() {
  // Sesuai GS: mengembalikan field "devices", dipetakan ke "items" & "keterangan"
  // agar komponen UI (seperti DaftarId.jsx) tetap berjalan normal.
  const res = await callApi("list");
  if (res.ok && res.devices) {
    return {
      ok: true,
      items: res.devices.map((item) => ({
        id: item.id,
        keterangan: item.name,
        addedAt: item.addedAt,
      })),
    };
  }
  return res;
}

/** Menghapus ID dari Google Sheet. -> { ok, message } */
export function removeId(id) {
  // Sesuai GS: menggunakan parameter "deviceId"
  return callApi("remove", { deviceId: id });
}
