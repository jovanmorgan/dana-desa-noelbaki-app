import React from "react";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/dashboard.css";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard">
      <div className="dashboard__card">
        <img src="/img/logo.png" alt="Logo Desa Noelbaki" />
        <h1>Selamat datang, {user?.username}</h1>
        <p>
          Ini halaman placeholder pasca-login. Sambungkan modul-modul admin
          Anda (anggaran, bidang, kepala desa, dsb.) di sini.
        </p>
        <button onClick={logout}>
          <LogOut size={16} /> Keluar
        </button>
      </div>
    </div>
  );
}
