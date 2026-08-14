import React, { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import "../styles/navbar.css";

const LINKS = [
  { href: "#home", label: "Beranda" },
  { href: "#layanan", label: "Layanan" },
  { href: "#tentang", label: "Tentang" },
  { href: "#program", label: "Program" },
  { href: "#galeri", label: "Galeri" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
      const scrollPos = window.scrollY;
      for (const link of LINKS) {
        const section = document.querySelector(link.href);
        if (!section) continue;
        const top = section.offsetTop - 140;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          setActive(link.href);
        }
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll saat menu mobile terbuka
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Tutup menu mobile jika layar membesar (resizing)
  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 860) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <nav className={`nb-navbar ${scrolled ? "nb-navbar--scrolled" : ""} ${open ? "nb-navbar--open" : ""}`}>
      <div className="nb-navbar__bar">
        <a href="#home" className="nb-navbar__brand" onClick={() => setOpen(false)}>
          <img src="/img/logo.png" alt="Logo Desa Noelbaki" />
          <span>
            <strong>Desa Noelbaki</strong>
            <small>Kec. Kupang Tengah &middot; NTT</small>
          </span>
        </a>

        {/* Links Menu Desktop */}
        <div className="nb-navbar__links">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href ? "active" : ""}
            >
              {link.label}
            </a>
          ))}
          {/* Tombol Login Pill-style */}
          <a href="/login" className="nb-navbar__cta">
            <span>Login</span>
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Hamburger Toggle Mobile */}
        <button
          type="button"
          className="nb-navbar__toggle"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Menu Mobile */}
      <div className={`nb-navbar__mobile ${open ? "is-open" : ""}`}>
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={active === link.href ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a href="/login" className="nb-navbar__mobile-cta" onClick={() => setOpen(false)}>
          <span>Login</span>
          <ArrowRight size={15} />
        </a>
      </div>
    </nav>
  );
}