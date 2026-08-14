# Portal Desa Noelbaki — React

Rombakan rapi dari kode lama (`index.php` + kumpulan `.jsx` yang belum
terhubung) menjadi satu aplikasi React (Vite) yang utuh, dengan tema visual
"Desa Noelbaki" (navy institusional + emas, dengan aksen ikat NTT) yang
diperhalus, dan alur **login yang digerbangi pengecekan ID ke Google Sheet**.

## Struktur proyek

```
noelbaki-desa-app/
├── apps-script/Code.gs        # Backend Google Apps Script (baca/tulis Google Sheet)
├── public/img/                # Aset gambar (logo, foto kantor desa, dll)
├── src/
│   ├── components/
│   │   ├── AksesGate.jsx      # Gerbang: cek ID ke Google Sheet sebelum /login dibuka
│   │   ├── Navbar.jsx / Footer.jsx / Toast.jsx
│   ├── context/AuthContext.jsx
│   ├── lib/
│   │   ├── idClient.js        # Membuat & menyimpan ID unik per-browser
│   │   └── sheetApi.js        # Klien fetch ke Apps Script
│   ├── pages/
│   │   ├── Beranda.jsx        # Halaman utama (dulu index.php)
│   │   ├── Login.jsx
│   │   ├── Forbidden.jsx      # Halaman 403
│   │   ├── DaftarId.jsx       # Alat bantu lihat & daftarkan ID ke Sheet
│   │   └── Dashboard.jsx      # Placeholder setelah login berhasil
│   └── styles/                # CSS per halaman/komponen
└── package.json
```

## Alur akses (inti permintaan Anda)

1. Pengunjung membuka `/login`.
2. `AksesGate` mengambil **ID unik browser ini** (`src/lib/idClient.js`,
   disimpan di localStorage, dibuat otomatis sekali) lalu mengirimkannya ke
   Google Apps Script (`checkId`).
3. Apps Script membaca Google Sheet:
   - **ID ditemukan** → gate meloloskan, halaman **Login** ditampilkan.
   - **ID tidak ditemukan** → diarahkan ke **`/403?reason=id`**.
   - **Server gagal dihubungi** → diarahkan ke **`/403?reason=error`**
     (tidak otomatis diloloskan, demi keamanan).
4. Di halaman 403, pengguna bisa menyalin ID-nya dan mengirim permintaan
   pendaftaran ke Admin lewat WhatsApp.
5. Admin (atau siapa pun yang ID-nya belum terdaftar) bisa membuka
   `/daftar-id` untuk melihat ID miliknya sendiri dan mendaftarkannya
   langsung ke Google Sheet.

Login username/password sesudah lolos gate ini (`AuthContext.jsx`) masih
berupa **demo** (cek input tidak kosong) — silakan sambungkan ke endpoint
login backend Anda yang sesungguhnya sebelum dipakai produksi (lihat
komentar `TODO` di `src/context/AuthContext.jsx`).

## Menjalankan proyek

```bash
npm install
cp .env.example .env      # lalu isi VITE_APPS_SCRIPT_URL
npm run dev
```

## Menyiapkan backend Google Sheet

Ikuti langkah lengkap di komentar bagian atas `apps-script/Code.gs`:

1. Buat Google Sheet baru dengan sheet bernama `Whitelist`, header baris 1:
   `id | keterangan | ditambahkan_pada`.
2. Extensions → Apps Script, tempel isi `apps-script/Code.gs`.
3. Deploy → New deployment → Web app → Execute as **Me**, Who has access
   **Anyone**. Salin URL hasilnya.
4. Tempel URL itu ke `.env` sebagai `VITE_APPS_SCRIPT_URL`.

## Yang masih perlu Anda sambungkan sendiri

- **Form Usulan** di Beranda (`USULAN_ENDPOINT` di `src/pages/Beranda.jsx`)
  masih menunjuk ke `/proses/usulan/tambah.php` sebagai placeholder — arahkan
  ke backend PHP/Apps Script Anda yang sesungguhnya.
- **Login username/password** — ganti demo di `AuthContext.jsx` dengan
  pemanggilan API login yang sesungguhnya.
- **Nomor WhatsApp Admin** di `src/pages/Forbidden.jsx` (`WHATSAPP_NUMBER`).
