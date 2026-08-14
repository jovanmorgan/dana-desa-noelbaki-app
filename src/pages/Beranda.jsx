import React, { useState } from "react";
import {
  ClipboardList,
  Coins,
  LineChart,
  MapPin,
  ShieldCheck,
  HandHeart,
  ArrowRight,
  User,
  Home as HomeIcon,
  CalendarDays,
  MessageSquareText,
  Phone,
  Mail,
  Target,
  Eye,
  Users,
  Sprout,
  GraduationCap,
  Building2,
  Quote,
  ChevronDown,
  Megaphone,
  Landmark,
  Wheat,
  Palette,
  Mountain,
  Stethoscope,
  Store,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Send,
} from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import Toast from "../components/Toast.jsx";
import "../styles/beranda.css";

const USULAN_ENDPOINT = "/proses/usulan/tambah.php";

const DUSUN_DATA = {
  Aisakeu: {
    "RT 01": "RW 01", "RT 02": "RW 01", "RT 03": "RW 01",
    "RT 04": "RW 02", "RT 05": "RW 02", "RT 06": "RW 02",
    "RT 07": "RW 03", "RT 08": "RW 03",
    "RT 09": "RW 04", "RT 10": "RW 04",
  },
  Kiuteta: {
    "RT 011": "RW 05", "RT 012": "RW 05",
    "RT 013": "RW 06", "RT 014": "RW 06", "RT 015": "RW 06",
    "RT 016": "RW 07", "RT 017": "RW 07",
    "RT 018": "RW 08", "RT 019": "RW 08",
  },
  Kuannoah: {
    "RT 020": "RW 09", "RT 021": "RW 09", "RT 022": "RW 09",
    "RT 023": "RW 010", "RT 024": "RW 010", "RT 025": "RW 010",
    "RT 026": "RW 011", "RT 027": "RW 011", "RT 028": "RW 011",
    "RT 029": "RW 012", "RT 030": "RW 012", "RT 031": "RW 012",
    "RT 032": "RW 013", "RT 033": "RW 013", "RT 036": "RW 013",
  },
  Dendeng: {
    "RT 037": "RW 014", "RT 038": "RW 014", "RT 039": "RW 014",
    "RT 040": "RW 015", "RT 041": "RW 015", "RT 042": "RW 015",
    "RT 043": "RW 016", "RT 044": "RW 016", "RT 045": "RW 016",
    "RT 046": "RW 017", "RT 047": "RW 017", "RT 048": "RW 017",
    "RT 049": "RW 018", "RT 050": "RW 018", "RT 051": "RW 018",
    "RT 052": "RW 019", "RT 053": "RW 019", "RT 054": "RW 019",
  },
  Behaur: {
    "RT 055": "RW 020", "RT 056": "RW 020",
    "RT 057": "RW 021", "RT 058": "RW 021",
  },
};

const TOTAL_DUSUN = Object.keys(DUSUN_DATA).length;
const TOTAL_RT = Object.values(DUSUN_DATA).reduce(
  (sum, rts) => sum + Object.keys(rts).length, 0
);
const TOTAL_RW = new Set(
  Object.values(DUSUN_DATA).flatMap((rts) => Object.values(rts))
).size;

const ANNOUNCEMENTS = [
  "Musyawarah Desa Perencanaan Pembangunan — segera hadir, pantau jadwal terbaru",
  "Pelayanan administrasi surat-menyurat kini bisa diajukan online",
  "Penyaluran Bantuan Langsung Tunai tahap berjalan — cek status di kantor desa",
  "Posyandu balita & lansia rutin setiap bulan di masing-masing dusun",
  "Laporan realisasi anggaran desa dipublikasikan secara berkala demi transparansi",
];

const STATS = [
  { icon: <Building2 size={28} />, value: `${TOTAL_DUSUN}`, label: "Dusun Terdaftar" },
  { icon: <Users size={28} />, value: `${TOTAL_RT}`, label: "RT Aktif" },
  { icon: <Landmark size={28} />, value: `${TOTAL_RW}`, label: "RW Aktif" },
  { icon: <HandHeart size={28} />, value: "6.500+", label: "Warga Terlayani" },
];

const SERVICES = [
  {
    icon: <ClipboardList size={32} />,
    title: "Program Kerja",
    desc: "Kantor Desa Noelbaki memiliki berbagai program kerja terencana untuk meningkatkan kesejahteraan masyarakat secara terukur.",
    href: "/program_kerja",
  },
  {
    icon: <Coins size={32} />,
    title: "Penggunaan Anggaran",
    desc: "Pengelolaan anggaran dana desa transparan untuk pembangunan infrastruktur, layanan publik, dan pemberdayaan masyarakat.",
    href: "/anggaran_dana",
  },
  {
    icon: <LineChart size={32} />,
    title: "Realisasi Kegiatan",
    desc: "Laporan realisasi kegiatan fisik, sosial, dan ekonomi desa yang dapat diakses publik sebagai wujud akuntabilitas.",
    href: "/realisasi",
  },
];

const ABOUT_POINTS = [
  "Pelayanan Masyarakat Optimal & Cepat",
  "Transparansi Anggaran & Akuntabel",
  "Infrastruktur Desa Terus Berkembang",
  "Program Pemberdayaan Berkelanjutan",
  "Pelatihan Keterampilan Pemuda & Ibu Rumah Tangga",
  "Kolaborasi & Gotong Royong Antar Warga",
];

const MISI = [
  "Meningkatkan kualitas pelayanan publik yang cepat, ramah, dan transparan.",
  "Mendorong pembangunan infrastruktur yang merata di seluruh dusun.",
  "Memberdayakan ekonomi warga melalui pelatihan dan pengembangan UMKM desa.",
  "Menjaga kelestarian budaya dan tradisi gotong royong khas Noelbaki.",
  "Mewujudkan tata kelola anggaran desa yang terbuka dan dapat dipertanggungjawabkan.",
];

const TEAM = [
  { img: "/img/team-1.jpg", name: "Yohanes Anin", role: "Kepala Desa" },
  { img: "/img/team-2.jpg", name: "Maria Selan", role: "Sekretaris Desa" },
  { img: "/img/team-3.jpg", name: "Dominggus Toy", role: "Bendahara Desa" },
  { img: "/img/team-4.jpg", name: "Christin Bani", role: "Kaur Pelayanan Umum" },
];

const POTENSI = [
  { img: "https://cdn.antaranews.com/cache/1200x800/2025/04/29/WhatsApp-Image-2025-04-29-at-11.15.34.jpeg", icon: <Wheat size={20} />, title: "Pertanian & Agraris", desc: "Padi, jagung, dan hortikultura menjadi tumpuan ekonomi utama warga desa." },
  { img: "https://awsimages.detik.net.id/community/media/visual/2026/01/20/cuaca-ekstrem-mengakibatkan-ribuan-ternak-sapi-yang-hendak-dikirim-ke-luar-daerah-tertahan-di-pelabuban-tenau-kupang-ntt-foto--1768895982722_169.jpeg?w=500&q=90", icon: <Sprout size={20} />, title: "Peternakan Lokal", desc: "Sapi, babi, dan unggas dikembangkan secara produktif sebagai sumber penghasilan tambahan." },
  { img: "https://images.bisnis.com/posts/2021/03/25/1372207/tenun7sah.jpg", icon: <Palette size={20} />, title: "Kerajinan Tenun", desc: "Kain tenun ikat khas NTT diproduksi oleh kelompok pengrajin ibu-ibu sebagai warisan budaya." },
  { img: "https://indonesiajuara.asia/wp-content/uploads/2023/03/Pulau-Padar-Labuan-Bajo.webp", icon: <Mountain size={20} />, title: "Wisata Alam", desc: "Keindahan perbukitan dan hamparan sawah hijau dikembangkan sebagai destinasi lokal." },
];

const PROGRAMS = [
  { img: "https://cdn.antaranews.com/cache/1200x800/2025/11/08/1000732529.jpg", icon: <GraduationCap size={20} />, title: "Pelatihan Keterampilan Warga", desc: "Pelatihan menjahit, keterampilan digital, dan tata boga bagi generasi muda & wanita tani." },
  { img: "https://static.promediateknologi.id/crop/0x0:0x0/0x0/webp/photo/p2/154/2023/11/19/IMG_20231119_191547-214706394.jpg", icon: <Stethoscope size={20} />, title: "Posyandu & Kesehatan Terpadu", desc: "Pemeriksaan kesehatan rutin balita, ibu hamil, dan lansia secara terintegrasi tiap bulan." },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPQS4JLNWiNyaP0IEYpyjKE5vXr47eaRtAHCrdab_zlA9TRs8Zvc5j0kcY&s=10", icon: <Store size={20} />, title: "Pemberdayaan UMKM Desa", desc: "Pendampingan modal usaha mikro, pengemasan produk modern, hingga pemasaran digital." },
];

const GALLERY = [
  "https://nttprov.go.id/berita/01092025083332WhatsAppImage2025-08-31at10.06.15.jpeg",
  "https://undana.ac.id/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-07-at-15.20.22-895x430.jpeg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZlKznyMqMkG5BgM96b4xSloO1M_3cWq1Otg3ETfxOeiQ5DlHNZc3wpq8&s=10",
  "https://statics.indorelawan.org/uploads/gallery/2019-7-29/5d676a32d7c0f1475e5c06b6.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOmLPc1VssrhhZYLh2YHzIxy22S-pJdq-z8jm1eXq_Ht6bFhSg3tHghgJw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZuKslACcP8llK6otCB7IdevlusF8uLUitWjxKOeXDaBFE-KD2x2wGMqQ&s=10",
];

const TESTIMONIALS = [
  { img: "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png", name: "Bpk. Simon Kause", role: "Warga Dusun Aisakeu", text: "Pelayanan surat-menyurat sekarang jauh lebih cepat dan transparan. Perangkat desa melayani dengan sangat ramah." },
  { img: "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png", name: "Ibu Ratna Bani", role: "Warga Dusun Kiuteta", text: "Program pelatihan menjahit memberi keterampilan baru yang langsung bisa saya manfaatkan untuk menambah penghasilan." },
  { img: "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png", name: "Bpk. Yustus Selan", role: "Warga Dusun Kuannoah", text: "Transparansi anggaran desa secara online seperti ini membuat masyarakat semakin percaya dan mendukung pembangunan." },
  { img: "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png", name: "Ibu Delvi Toy", role: "Warga Dusun Dendeng", text: "Layanan posyandu gratis dan teratur di dusun sangat membantu kami memantau tumbuh kembang anak-anak." },
];

const FAQS = [
  { q: "Bagaimana cara mengurus surat keterangan di Kantor Desa Noelbaki?", a: "Anda bisa datang langsung ke kantor desa pada jam kerja (08.00 - 15.00 WITA) atau menyampaikan usulan/permohonan awal melalui formulir usulan online di web ini." },
  { q: "Apakah setiap usulan warga pasti ditindaklanjuti?", a: "Ya, setiap usulan direkap secara sistematis untuk dibahas dalam Musrenbangdes sesuai skala prioritas dan ketersediaan anggaran desa." },
  { q: "Di mana warga bisa memantau penggunaan dana desa?", a: "Laporan penggunaan anggaran dan realisasi program diperbarui secara berkala dan dapat diakses pada menu Penggunaan Anggaran & Realisasi." },
  { q: "Apakah portal desa ini dikelola secara resmi?", a: "Benar, portal web ini merupakan sarana resmi Pemerintah Desa Noelbaki untuk keterbukaan informasi dan digitalisasi layanan publik." },
];

const EMPTY_FORM = {
  nama: "", alamat: "", tanggal: "", usulan: "", gender: "",
  no_hp: "", dusun: "", rt: "", rw: "",
};

function FaqItem({ item, open, onToggle }) {
  return (
    <div className={`nb-faq__item ${open ? "is-open" : ""}`}>
      <button type="button" className="nb-faq__q" onClick={onToggle}>
        <span>{item.q}</span>
        <ChevronDown size={20} className="nb-faq__chev" />
      </button>
      <div className="nb-faq__a">
        <p>{item.a}</p>
      </div>
    </div>
  );
}

export default function Beranda() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const rtOptions = form.dusun ? Object.keys(DUSUN_DATA[form.dusun]) : [];
  const rw = form.dusun && form.rt ? DUSUN_DATA[form.dusun][form.rt] : "";

  function update(field, value) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "dusun") {
        next.rt = "";
        next.rw = "";
      }
      if (field === "rt") {
        next.rw = prev.dusun ? DUSUN_DATA[prev.dusun][value] || "" : "";
      }
      return next;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(USULAN_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rw }),
      });
      if (!res.ok) throw new Error("bad_status");
      setToast({ type: "success", title: "Berhasil!", text: "Usulan Anda telah kami terima." });
      setForm(EMPTY_FORM);
    } catch {
      setToast({
        type: "info",
        title: "Belum terhubung ke server",
        text: "Endpoint usulan belum dikonfigurasi. Sambungkan ke backend Anda di src/pages/Beranda.jsx.",
        duration: 3200,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="beranda">
      <Navbar />

      {/* 1. Hero Section */}
      <section className="nb-hero" id="home">
        <img src="/img/ft1.jpg" alt="Kantor Desa Noelbaki" />
        <div className="nb-hero__overlay">
          <div className="nb-hero__content">
            <div className="nb-eyebrow nb-eyebrow--hero">
              <Sparkles size={14} /> Pelayanan Publik Digital
            </div>
            <h1>Selamat Datang di Portal Desa Noelbaki</h1>
            <p>
              Mewujudkan tata kelola pemerintahan desa yang transparan, inovatif,
              dan berorientasi penuh pada pelayanan serta kesejahteraan masyarakat.
            </p>
            <div className="nb-hero__actions">
              <a href="#tentang" className="btn btn-gold">
                Jelajahi Desa <ArrowRight size={16} />
              </a>
              <a href="#data_usulan" className="btn btn-outline-light">
                Beri Usulan
              </a>
            </div>
            <div className="nb-hero__badges">
              <span><MapPin size={15} /> {TOTAL_DUSUN} Dusun Wilayah</span>
              <span><ShieldCheck size={15} /> Transparansi Terjamin</span>
              <span><HandHeart size={15} /> Gotong Royong</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Ticker Pengumuman */}
      <div className="nb-ticker">
        <div className="nb-ticker__label">
          <Megaphone size={16} /> Pengumuman
        </div>
        <div className="nb-ticker__track">
          <div className="nb-ticker__group">
            {ANNOUNCEMENTS.map((a, i) => (
              <span key={`a-${i}`}>{a}</span>
            ))}
          </div>
          <div className="nb-ticker__group" aria-hidden="true">
            {ANNOUNCEMENTS.map((a, i) => (
              <span key={`b-${i}`}>{a}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="ikat-divider" />

      {/* 3. Statistik Desa */}
      <section className="nb-section nb-stats">
        <div className="nb-container">
          <div className="nb-stats__grid">
            {STATS.map((s) => (
              <div className="nb-stats__card" key={s.label}>
                <div className="nb-stats__icon">{s.icon}</div>
                <div className="nb-stats__info">
                  <h2>{s.value}</h2>
                  <p>{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Layanan Utama */}
      <section className="nb-section" id="layanan">
        <div className="nb-container">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Layanan Utama
            </span>
            <h1>Layanan Informasi Desa</h1>
            <p className="nb-section__subtitle">
              Akses informasi prioritas pembangunan, keuangan, dan realisasi kerja secara mudah.
            </p>
          </div>
          <div className="nb-service-grid">
            {SERVICES.map((s) => (
              <a href={s.href} className="service-card" key={s.title}>
                <div className="service-card__icon">{s.icon}</div>
                <h5>{s.title}</h5>
                <p>{s.desc}</p>
                <div className="service-card__link">
                  Lihat Detail <ArrowRight size={14} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About / Profil */}
      <section className="nb-section nb-section--tint" id="tentang">
        <div className="nb-container nb-about">
          <div className="nb-about__image">
            <img src="/img/ft2.jpg" alt="Kantor Desa Noelbaki" />
            <div className="nb-about__badge">
              <span>Desa Mandiri &amp; Sejahtera</span>
            </div>
          </div>
          <div className="nb-about__text">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Profil Desa
            </span>
            <h1>Pusat Pelayanan &amp; Pembangunan Noelbaki</h1>
            <p>
              Kantor Desa Noelbaki bertekad menjadi pusat pelayanan publik yang cepat, akuntabel, dan terbuka. Kami mengutamakan partisipasi masyarakat dalam setiap tahapan perencanaan serta pelaksanaan program kerja.
            </p>
            <p>
              Dengan mengintegrasikan teknologi dan semangat gotong royong lokal, kami terus mendorong kemajuan infrastruktur, peningkatan mutu kesehatan, dan kebangkitan ekonomi warga.
            </p>
            <ul className="nb-about__points">
              {ABOUT_POINTS.map((pt) => (
                <li key={pt}>
                  <CheckCircle2 size={16} /> {pt}
                </li>
              ))}
            </ul>
            <a href="#program" className="btn btn-gold">
              Lihat Program Kerja
            </a>
          </div>
        </div>
      </section>

      {/* 6. Visi & Misi */}
      <section className="nb-section" id="visi-misi">
        <div className="nb-container">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Arah Pembangunan
            </span>
            <h1>Visi &amp; Misi Desa</h1>
          </div>
          <div className="nb-vismis">
            <div className="nb-vismis__card">
              <div className="nb-vismis__icon"><Eye size={28} /></div>
              <h4>Visi</h4>
              <p>
                Mewujudkan Desa Noelbaki yang mandiri, sejahtera, dan berbudaya melalui tata kelola pemerintahan yang transparan serta pembangunan merata berlandaskan gotong royong.
              </p>
            </div>
            <div className="nb-vismis__card">
              <div className="nb-vismis__icon"><Target size={28} /></div>
              <h4>Misi</h4>
              <ul>
                {MISI.map((m) => (
                  <li key={m}>
                    <ArrowRight size={14} /> {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Potensi Desa */}
      <section className="nb-section" id="potensi">
        <div className="nb-container">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Keunggulan Lokal
            </span>
            <h1>Potensi &amp; Produk Unggulan</h1>
          </div>
          <div className="nb-potensi-grid">
            {POTENSI.map((p) => (
              <div className="nb-potensi-card" key={p.title}>
                <div className="nb-potensi-card__img">
                  <img src={p.img} alt={p.title} />
                  <span className="nb-potensi-card__badge">{p.icon}</span>
                </div>
                <div className="nb-potensi-card__body">
                  <h5>{p.title}</h5>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Program Unggulan */}
      <section className="nb-section nb-section--tint" id="program">
        <div className="nb-container">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Agenda Prioritas
            </span>
            <h1>Program Kerja Unggulan</h1>
          </div>
          <div className="nb-program-grid">
            {PROGRAMS.map((p) => (
              <div className="nb-program-card" key={p.title}>
                <div className="nb-program-card__img">
                  <img src={p.img} alt={p.title} />
                </div>
                <div className="nb-program-card__body">
                  <span className="nb-program-card__icon">{p.icon}</span>
                  <h5>{p.title}</h5>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Wilayah Administrasi */}
      <section className="nb-section" id="wilayah">
        <div className="nb-container">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Pembagian Wilayah
            </span>
            <h1>Dusun, RT &amp; RW</h1>
          </div>
          <div className="nb-dusun-grid">
            {Object.entries(DUSUN_DATA).map(([dusun, rts]) => {
              const rwCount = new Set(Object.values(rts)).size;
              return (
                <div className="nb-dusun-card" key={dusun}>
                  <div className="nb-dusun-card__header">
                    <div className="nb-dusun-card__icon"><BookOpen size={20} /></div>
                    <h5>Dusun {dusun}</h5>
                  </div>
                  <div className="nb-dusun-card__stats">
                    <div className="nb-dusun-stat">
                      <strong>{Object.keys(rts).length}</strong>
                      <span>RT</span>
                    </div>
                    <div className="nb-dusun-stat">
                      <strong>{rwCount}</strong>
                      <span>RW</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Galeri Kegiatan */}
      <section className="nb-section nb-section--tint" id="galeri">
        <div className="nb-container">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Dokumentasi
            </span>
            <h1>Galeri Kegiatan Desa</h1>
          </div>
          <div className="nb-gallery-grid">
            {GALLERY.map((src, i) => (
              <div className="nb-gallery-item" key={src + i}>
                <img src={src} alt={`Kegiatan Desa Noelbaki ${i + 1}`} />
                <div className="nb-gallery-overlay">
                  <span>Kegiatan Desa</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Testimoni Warga */}
      <section className="nb-section" id="testimoni">
        <div className="nb-container">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Suara Masyrakat
            </span>
            <h1>Testimoni Warga Desa</h1>
          </div>
          <div className="nb-testi-grid">
            {TESTIMONIALS.map((t) => (
              <div className="nb-testi-card" key={t.name}>
                <Quote size={32} className="nb-testi-card__quote" />
                <p>"{t.text}"</p>
                <div className="nb-testi-card__person">
                  <img src={t.img} alt={t.name} />
                  <div>
                    <h6>{t.name}</h6>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="nb-section nb-section--tint" id="faq">
        <div className="nb-container nb-container--narrow">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Pusat Informasi
            </span>
            <h1>Pertanyaan Sering Diajukan</h1>
          </div>
          <div className="nb-faq">
            {FAQS.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 14. Form Usulan Warga */}
      <section className="nb-section" id="data_usulan">
        <div className="nb-container">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Aspirasi Warga
            </span>
            <h1>Kirimkan Usulan Anda</h1>
            <p className="nb-section__subtitle">
              Partisipasi Anda menentukan arah pembangunan Desa Noelbaki ke depan.
            </p>
          </div>

          <form className="nb-usulan-card" onSubmit={handleSubmit}>
            <div className="nb-field">
              <label htmlFor="nama">Nama Lengkap</label>
              <div className="nb-input">
                <User size={18} />
                <input id="nama" required placeholder="Masukkan nama Anda"
                  value={form.nama} onChange={(e) => update("nama", e.target.value)} />
              </div>
            </div>

            <div className="nb-field">
              <label htmlFor="alamat">Alamat Tempat Tinggal</label>
              <div className="nb-input">
                <HomeIcon size={18} />
                <input id="alamat" required placeholder="Jalan/Gang, No. Rumah"
                  value={form.alamat} onChange={(e) => update("alamat", e.target.value)} />
              </div>
            </div>

            <div className="nb-field">
              <label htmlFor="tanggal">Tanggal Pengajuan</label>
              <div className="nb-input">
                <CalendarDays size={18} />
                <input id="tanggal" type="date" required
                  value={form.tanggal} onChange={(e) => update("tanggal", e.target.value)} />
              </div>
            </div>

            <div className="nb-field">
              <label htmlFor="no_hp">Nomor HP / WhatsApp</label>
              <div className="nb-input">
                <Phone size={18} />
                <input id="no_hp" required placeholder="08xxxxxxxxxx"
                  value={form.no_hp} onChange={(e) => update("no_hp", e.target.value)} />
              </div>
            </div>

            <div className="nb-field">
              <label htmlFor="dusun">Dusun</label>
              <div className="nb-select-wrapper">
                <select id="dusun" required value={form.dusun}
                  onChange={(e) => update("dusun", e.target.value)}>
                  <option value="">-- Pilih Dusun --</option>
                  {Object.keys(DUSUN_DATA).map((d) => (
                    <option key={d} value={d}>Dusun {d}</option>
                  ))}
                </select>
                <ChevronDown size={18} className="nb-select-chev" />
              </div>
            </div>

            <div className="nb-field">
              <label htmlFor="rt">RT</label>
              <div className="nb-select-wrapper">
                <select id="rt" required value={form.rt} disabled={!form.dusun}
                  onChange={(e) => update("rt", e.target.value)}>
                  <option value="">-- Pilih RT --</option>
                  {rtOptions.map((rt) => (
                    <option key={rt} value={rt}>{rt}</option>
                  ))}
                </select>
                <ChevronDown size={18} className="nb-select-chev" />
              </div>
            </div>

            <div className="nb-field">
              <label htmlFor="rw">RW (Otomatis)</label>
              <div className="nb-select-wrapper">
                <select id="rw" required value={rw} disabled>
                  <option value="">-- Pilih RW --</option>
                  {rw && <option value={rw}>{rw}</option>}
                </select>
                <ChevronDown size={18} className="nb-select-chev" />
              </div>
            </div>

            <div className="nb-field">
              <label>Jenis Kelamin</label>
              <div className="nb-radio-row">
                <label className="nb-radio">
                  <input type="radio" name="gender" value="Laki-laki" required
                    checked={form.gender === "Laki-laki"}
                    onChange={(e) => update("gender", e.target.value)} />
                  <span>Laki-laki</span>
                </label>
                <label className="nb-radio">
                  <input type="radio" name="gender" value="Perempuan" required
                    checked={form.gender === "Perempuan"}
                    onChange={(e) => update("gender", e.target.value)} />
                  <span>Perempuan</span>
                </label>
              </div>
            </div>

            <div className="nb-field nb-field--full">
              <label htmlFor="usulan">Isi Usulan / Detail Permohonan</label>
              <div className="nb-input nb-input--textarea">
                <MessageSquareText size={18} />
                <textarea id="usulan" rows={4} required placeholder="Tuliskan usulan pembangunan, perbaikan fasilitas, atau aspirasi Anda di sini..."
                  value={form.usulan} onChange={(e) => update("usulan", e.target.value)} />
              </div>
            </div>

            <button type="submit" className="btn btn-gold nb-usulan-card__submit" disabled={submitting}>
              {submitting ? "Mengirim..." : <>Kirim Usulan <Send size={16} /></>}
            </button>
          </form>
        </div>
      </section>

      {/* 15. CTA Partisipasi */}
      <section className="nb-cta">
        <div className="nb-container nb-cta__inner">
          <div className="nb-cta__text">
            <span className="nb-eyebrow nb-eyebrow--light">
              <Sparkles size={13} /> Ayo Berpartisipasi
            </span>
            <h1>Mari Bergotong Royong Membangun Desa Noelbaki</h1>
            <p>Setiap gagasan dan kepedulian Anda sangat berarti bagi kemandirian dan kemajuan desa kita bersama.</p>
          </div>
          <div className="nb-cta__actions">
            <a href="#data_usulan" className="btn btn-gold">
              Sampaikan Usulan <ArrowRight size={16} />
            </a>
            <a href="#kontak" className="btn btn-outline-light">
              Hubungi Kami
            </a>
          </div>
        </div>
      </section>

      {/* 16. Kontak & Lokasi */}
      <section className="nb-section" id="kontak">
        <div className="nb-container">
          <div className="nb-section__head">
            <span className="nb-eyebrow">
              <Sparkles size={13} /> Kontak Kami
            </span>
            <h1>Hubungi Kantor Desa</h1>
          </div>
          <div className="nb-contact">
            <div className="nb-contact__info">
              <h5>Informasi Layanan</h5>
              <p className="nb-contact__lead">
                Kunjungi kantor desa kami pada jam operasional kerja atau sampaikan pesan melalui kontak resmi di bawah ini.
              </p>
              <div className="nb-contact__item">
                <div className="nb-contact__icon"><MapPin size={20} /></div>
                <div>
                  <h6>Alamat Kantor</h6>
                  <p>Desa Noelbaki, Kec. Kupang Tengah, Kabupaten Kupang, Nusa Tenggara Timur.</p>
                </div>
              </div>
              <div className="nb-contact__item">
                <div className="nb-contact__icon"><Phone size={20} /></div>
                <div>
                  <h6>Telepon / WhatsApp</h6>
                  <p>+62 812 3456 7890</p>
                </div>
              </div>
              <div className="nb-contact__item">
                <div className="nb-contact__icon"><Mail size={20} /></div>
                <div>
                  <h6>Email Resmi</h6>
                  <p>info@desa-noelbaki.id</p>
                </div>
              </div>
            </div>
            <div className="nb-contact__map">
              <iframe
                title="Lokasi Kantor Desa Noelbaki"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125670.30599399545!2d123.55666444589338!3d-10.16463144622744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2c56817ea92e5767%3A0x98b915bd574e1973!2sKantor%20DESA%20NOELBAKI!5e0!3m2!1sid!2sid!4v1743025052973!5m2!1sid!2sid"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}