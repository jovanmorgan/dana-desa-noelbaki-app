import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "noelbaki_auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });

  // NOTE: ini pengecekan kredensial demo (username/password) saja.
  // Sebelum ke produksi, ganti isi fungsi ini dengan pemanggilan endpoint
  // login backend kamu yang sesungguhnya (mis. POST /api/login ke
  // Laravel/PHP), lalu simpan token/sesi yang dikembalikan server.
  function login(username, password) {
    if (username.trim() && password.trim()) {
      const nextUser = { username };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      setUser(nextUser);
      return { ok: true };
    }
    return { ok: false, message: "Username dan password wajib diisi." };
  }

  function logout() {
    window.localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
