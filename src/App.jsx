import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Beranda from "./pages/Beranda.jsx";
import Login from "./pages/Login.jsx";
import Forbidden from "./pages/Forbidden.jsx";
import DaftarId from "./pages/DaftarId.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AksesGate from "./components/AksesGate.jsx";
import { useAuth } from "./context/AuthContext.jsx";

function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Beranda />} />

      {/* /login dilindungi AksesGate: ID klien dicek ke Google Sheet dulu.
          Ada -> form login ditampilkan. Belum ada -> lempar ke /403. */}
      <Route
        path="/login"
        element={
          <AksesGate>
            <Login />
          </AksesGate>
        }
      />

      <Route path="/403" element={<Forbidden />} />
      <Route path="/daftar-id" element={<DaftarId />} />

      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
