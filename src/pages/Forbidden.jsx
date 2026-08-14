import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Lock, MessageCircle, LogIn, Home, Info, Fingerprint, WifiOff } from "lucide-react";
import { getClientId } from "../lib/idClient.js";
import "../styles/forbidden.css";

// TODO: ganti dengan nomor WhatsApp Admin Desa Noelbaki yang sesungguhnya.
const WHATSAPP_NUMBER = "6283174144707";

export default function Forbidden() {
  const host = typeof window !== "undefined" ? window.location.origin : "";
  const [params] = useSearchParams();
  const reason = params.get("reason"); // "id" | "error" | null
  const isIdReason = reason === "id";
  const isErrorReason = reason === "error";
  const clientId = isIdReason || isErrorReason ? getClientId() : "";

  const message = encodeURIComponent(
    isIdReason
      ? `Halo Admin 👋,\n\nID saya belum terdaftar untuk mengakses halaman login.\n\nID:\n${clientId}\n\nWebsite:\n${host}\n\nMohon bantuannya agar ID saya didaftarkan.\n\nTerima kasih.`
      : `Halo Admin 👋,\n\nSaya ingin mengajukan permohonan akses untuk login ke sistem.\n\nWebsite:\n${host}\n\nMohon bantuannya agar akun saya dapat diberikan izin untuk mengakses sistem.\n\nTerima kasih.`
  );

  return (
    <div className="forbidden">
      <div className="forbidden__card">
        <div className="forbidden__icon">
          {isErrorReason ? (
            <WifiOff size={30} />
          ) : isIdReason ? (
            <Fingerprint size={30} />
          ) : (
            <Lock size={30} />
          )}
        </div>

        <h1>403</h1>
        <h2>
          {isErrorReason
            ? "Tidak Bisa Memeriksa Akses"
            : isIdReason
            ? "ID Tidak Dikenali"
            : "Akses Ditolak"}
        </h2>

        <p>
          {isErrorReason ? (
            <>
              Sistem gagal menghubungi server untuk memverifikasi akses Anda.
              Coba muat ulang halaman beberapa saat lagi, atau hubungi
              Administrator jika masalah berlanjut.
            </>
          ) : isIdReason ? (
            <>
              Mohon maaf, ID Anda belum terdaftar di data Desa Noelbaki
              sehingga belum bisa membuka halaman login. Demi menjaga
              keamanan sistem, hanya ID yang telah terdaftar yang dapat
              melanjutkan.
            </>
          ) : (
            <>
              Mohon maaf, Anda belum memiliki izin untuk membuka halaman ini.
              Demi menjaga keamanan sistem, hanya pengguna yang telah
              memperoleh hak akses yang dapat melanjutkan.
            </>
          )}
        </p>

        {(isIdReason || isErrorReason) && (
          <div className="forbidden__idbox">ID: {clientId}</div>
        )}

        <div className="forbidden__alert">
          <strong>
            <Info size={15} /> Membutuhkan Akses?
          </strong>
          <br />
          {isIdReason ? (
            <>
              Kirimkan ID di atas kepada Administrator melalui WhatsApp agar
              ID Anda dapat didaftarkan ke sistem.
            </>
          ) : isErrorReason ? (
            <>
              Jika ID di atas seharusnya sudah terdaftar, laporkan hal ini
              kepada Administrator.
            </>
          ) : (
            <>
              Jika Anda merasa seharusnya memiliki izin untuk masuk ke
              sistem, silakan ajukan permohonan akses kepada Administrator
              melalui WhatsApp. Kami akan membantu proses verifikasi
              secepat mungkin.
            </>
          )}
        </div>

        <div className="forbidden__buttons">
          <a
            href={`https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa"
          >
            <MessageCircle size={17} /> Ajukan Akses via WhatsApp
          </a>

          <div className="forbidden__row">
            <Link to="/login" className="btn-outline">
              Login <LogIn size={16} />
            </Link>
            <Link to="/" className="btn-outline">
              Beranda <Home size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
