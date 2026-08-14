import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { User, KeyRound, Eye, EyeOff, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/dashboard";

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Demo-only check — ganti AuthContext.login dengan pemanggilan API
    // sungguhan (mis. POST /api/login) saat menghubungkan ke backend.
    setTimeout(() => {
      const result = login(username, password);
      setLoading(false);
      if (result.ok) {
        navigate(redirectTo, { replace: true });
      } else {
        setError(result.message);
      }
    }, 400);
  }

  return (
    <div className="login">
      <div className="login__card">
        <div className="login__logo">
          <img src="/img/logo.png" alt="Logo Desa Noelbaki" />
        </div>
        <h1>Selamat Datang</h1>
        <p className="login__sub">Masuk untuk mengakses Portal Desa Noelbaki</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <User size={18} />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="field">
            <KeyRound size={18} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="field__toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {error && <p className="login__error">{error}</p>}

          <button type="submit" className="login__submit" disabled={loading}>
            {loading ? "Memproses..." : (
              <>
                Login <LogIn size={17} />
              </>
            )}
          </button>
        </form>

        <p className="login__back">
          <Link to="/">← Kembali ke beranda</Link>
        </p>
      </div>
    </div>
  );
}
