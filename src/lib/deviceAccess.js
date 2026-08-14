// ===========================================================================
// Device Access Control (DEMO)
// ---------------------------------------------------------------------------
// Setiap browser/perangkat punya "Device ID" unik yang dibuat sekali lalu
// disimpan permanen di localStorage perangkat itu sendiri.
//
// Sebelum boleh membuka halaman /login, Device ID perangkat tsb harus ada
// di dalam "whitelist". Kalau tidak ada di whitelist -> diarahkan ke /403.
//
// PENTING (baca sebelum dipakai produksi):
// Karena project ini murni frontend (tanpa server/database), whitelist di
// bawah ini disimpan di localStorage browser sebagai pengganti "file
// tertentu". Ini cukup untuk demo, TAPI:
//   - localStorage hanya tersimpan di browser itu sendiri, tidak dibagikan
//     ke perangkat/browser lain, dan bisa dihapus/diedit manual oleh user
//     lewat DevTools. Ini BUKAN mekanisme keamanan yang kuat.
//   - Untuk produksi sungguhan, pindahkan validasi Device ID ini ke backend
//     (mis. endpoint Laravel: POST /api/devices/register,
//     GET /api/devices/check?device_id=...), simpan whitelist di database,
//     dan lakukan pengecekan di server saat proses login, bukan cuma di
//     React. Field DEVICE_ID di sini bisa tetap dipakai sebagai identifier
//     yang dikirim ke backend.
// ===========================================================================

const DEVICE_ID_KEY = "dukcapil_device_id";
const WHITELIST_KEY = "dukcapil_device_whitelist";

// Whitelist awal (bawaan aplikasi). Anggap ini "file tertentu" yang berisi
// daftar perangkat yang sudah diizinkan sejak awal. Tambahkan Device ID di
// sini kalau mau langsung mengizinkan perangkat tertentu tanpa proses
// pendaftaran manual lewat halaman /daftar-perangkat.
const DEFAULT_WHITELIST = [
  // { id: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx", name: "Komputer Admin Utama", addedAt: "2026-01-01T00:00:00.000Z" },
];

function generateId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  // fallback sederhana untuk browser lama
  return "dev-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/** Mengambil Device ID perangkat ini, membuat baru kalau belum ada. */
export function getDeviceId() {
  let id = window.localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = generateId();
    window.localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

/** Mengambil seluruh daftar whitelist (bawaan + hasil pendaftaran). */
export function getWhitelist() {
  const raw = window.localStorage.getItem(WHITELIST_KEY);
  const registered = raw ? JSON.parse(raw) : [];
  return [...DEFAULT_WHITELIST, ...registered];
}

/** Cek apakah sebuah Device ID sudah diizinkan. */
export function isDeviceAllowed(deviceId) {
  return getWhitelist().some((d) => d.id === deviceId);
}

/** Mendaftarkan Device ID ke whitelist (ditulis ke localStorage). */
export function registerDevice(deviceId, name) {
  if (isDeviceAllowed(deviceId)) {
    return { ok: false, message: "Perangkat ini sudah terdaftar." };
  }
  const raw = window.localStorage.getItem(WHITELIST_KEY);
  const registered = raw ? JSON.parse(raw) : [];
  registered.push({
    id: deviceId,
    name: name?.trim() || "Perangkat tanpa nama",
    addedAt: new Date().toISOString(),
  });
  window.localStorage.setItem(WHITELIST_KEY, JSON.stringify(registered));
  return { ok: true };
}

/** Menghapus Device ID dari whitelist (hanya yang didaftarkan manual). */
export function removeDevice(deviceId) {
  const raw = window.localStorage.getItem(WHITELIST_KEY);
  const registered = raw ? JSON.parse(raw) : [];
  const next = registered.filter((d) => d.id !== deviceId);
  window.localStorage.setItem(WHITELIST_KEY, JSON.stringify(next));
}

/** true kalau perangkat ini sendiri sudah ada di whitelist. */
export function isThisDeviceAllowed() {
  return isDeviceAllowed(getDeviceId());
}
