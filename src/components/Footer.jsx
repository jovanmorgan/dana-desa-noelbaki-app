import React from "react";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import "../styles/footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <div className="ikat-divider subtle" />
      <footer className="nb-footer">
        <div className="nb-footer__grid">
          <div>
            <h4>Tautan Cepat</h4>
            <a href="#tentang">Tentang Kami</a>
            <a href="#kontak">Kontak</a>
            <a href="#">Kebijakan Privasi</a>
            <a href="#">Syarat &amp; Ketentuan</a>
            <a href="#">FAQ &amp; Bantuan</a>
          </div>
          <div>
            <h4>Kontak</h4>
            <p>
              <MapPin size={15} /> Desa Noelbaki, Kec. Kupang Tengah, Kabupaten
              Kupang, Nusa Tenggara Timur.
            </p>
            <p>
              <Phone size={15} /> +62 812 3456 7890
            </p>
            <p>
              <Mail size={15} /> info@desa-noelbaki.id
            </p>
            <div className="nb-footer__social">
              <a href="#" aria-label="Facebook"><Facebook size={16} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={16} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={16} /></a>
            </div>
          </div>
        </div>
        <div className="nb-footer__bottom">
          <p>&copy; {year} <a href="#">Desa Noelbaki</a>, Seluruh Hak Cipta Dilindungi.</p>
          <div className="nb-footer__menu">
            <a href="#home">Beranda</a>
            <a href="#">Cookies</a>
            <a href="#">Bantuan</a>
            <a href="#">FAQ</a>
          </div>
        </div>
      </footer>
    </>
  );
}
