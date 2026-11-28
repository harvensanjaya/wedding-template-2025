import { useEffect, useState } from "react";

/**
 * Stellar Organizer — Company Profile (one-page)
 * -------------------------------------------------
 * Cara pakai di project React (Vite) kamu:
 * 1. Copy file ini ke src/pages/CompanyProfile.jsx (atau src/App.jsx kalau ini jadi halaman utama)
 * 2. Ganti semua placeholder di bagian DATA di bawah (nomor WA, email, IG, alamat)
 * 3. Ganti class "ph-*" (placeholder gradient blocks) dengan elemen <img src="..." /> asli
 *    begitu foto venue/pasangan sudah ada — tinggal swap div.ph-image jadi <img>.
 * 4. Font di-load lewat @import Google Fonts di dalam <style> — kalau mau lebih cepat,
 *    pindahkan link font itu ke index.html project kamu.
 */

const DATA = {
  brand: "Stellar Organizer",
  brandLogo: "Logo Tanpa Background.png",
  tagline: "Wedding organizer berbasis di Jakarta",
  whatsapp: "6285139420788", // ganti nomor WA asli, format 62xxxxxxxxxx
  email: "hello@stellarorganizer.com",
  instagram: "@stellarorganizer",
  teamPhoto: "/images/portfolio/5.jpeg", // isi path/URL foto tim, kosongkan dulu kalau belum ada
  // Atur posisi fokus foto tim kalau bagian pentingnya (wajah dll) kepotong.
  // Nilai: "center" | "top" | "bottom" | "left" | "right", atau custom "50% 20%".
  teamPhotoPosition: "center",
};

interface HeroPhoto {
  src: string;
  /** Sama seperti teamPhotoPosition — atur biar wajah/momen pentingnya nggak kepotong. */
  position?: string;
}

// Foto-foto yang muncul bergantian di hero (carousel). Kosongkan array ini
// kalau belum ada foto — hero otomatis balik ke background polos.
const heroPhotos: HeroPhoto[] = [
  { src: "/images/portfolio/2.jpeg", position: "center" },
  { src: "/images/portfolio/3.jpeg", position: "center" },
  { src: "/images/portfolio/4.jpeg", position: "center" },
  { src: "/images/portfolio/5.jpeg", position: "center" },
  { src: "/images/portfolio/7.jpeg", position: "center" },
  { src: "/images/portfolio/8.jpeg", position: "center" },
  { src: "/images/portfolio/9.jpeg", position: "center" },
];

const waLink = (text: string) =>
  `https://wa.me/${DATA.whatsapp}?text=${encodeURIComponent(text)}`;

const WA_MESSAGE = [
  "Halo Stellar Wedding,",
  "saya mau tanya jasa Wedding Organizer 📋",
  "",
  "◘ Nama : ",
  "◘ Tanggal Acara: ",
  "◘ Venue (jika sudah ada): ",
].join("\n");

const SprigMotif = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 120 220"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M60 210 C 58 160, 62 110, 58 20" />
    <path d="M58 60 C 40 50, 28 34, 26 10" />
    <path d="M60 95 C 80 86, 94 70, 98 46" />
    <path d="M58 130 C 38 124, 24 110, 18 88" />
    <path d="M60 165 C 82 158, 96 142, 100 118" />
  </svg>
);

const services = [
  {
    name: "Full Wedding Organizer",
    desc: "Kami pegang dari perencanaan awal sampai hari-H — konsep acara, budgeting, sampai koordinasi seluruh vendor.",
  },
  {
    name: "Wedding Day Coordination",
    desc: "Vendor sudah lengkap? Tim kami turun di hari-H untuk memastikan semuanya berjalan sesuai rundown.",
  },
  {
    name: "Venue & Vendor Curation",
    desc: "Kami bantu cari dan negosiasi venue serta vendor yang sesuai budget dan gaya pernikahan kalian.",
  },
  {
    name: "Konsep & Styling",
    desc: "Dari dekorasi sampai tata cahaya, kami rancang suasana yang mencerminkan cerita kalian berdua.",
  },
];

const steps = [
  {
    n: "01",
    title: "Konsultasi",
    desc: "Kita ngobrol soal visi, budget, dan tanggal pernikahan kalian.",
  },
  {
    n: "02",
    title: "Perencanaan",
    desc: "Kami susun konsep, timeline, dan daftar vendor yang sesuai.",
  },
  {
    n: "03",
    title: "Persiapan",
    desc: "Kami koordinasi seluruh vendor dan detail teknis menjelang hari-H.",
  },
  {
    n: "04",
    title: "Hari Bahagia",
    desc: "Kalian tinggal menikmati hari pernikahan, sisanya kami yang urus.",
  },
];

interface PortfolioItem {
  groomName: string;
  brideName: string;
  place: string;
  /** Path/URL foto asli. Kosongkan ("") kalau belum ada, nanti fallback ke gradient placeholder. */
  photo: string;
  /** Atur biar foto nggak kepotong di tengah. "center" | "top" | "bottom" | "left" | "right", atau "50% 20%". */
  position?: string;
}

const portfolio: PortfolioItem[] = [
  {
    groomName: "Albert",
    brideName: "Ella",
    place: "Jakarta, 2026",
    photo: "/images/portfolio/5.jpeg",
    position: "center",
  },
  {
    groomName: "Dedy",
    brideName: "Nadya",
    place: "Jakarta, 2026",
    photo: "/images/portfolio/7.jpeg",
    position: "top",
  },
  {
    groomName: "Gerry",
    brideName: "Sylvia",
    place: "Jakarta, 2023",
    photo: "/images/portfolio/1.jpeg",
    position: "top",
  },
  {
    groomName: "Opa Hendra",
    brideName: "Oma Lenny",
    place: "Jakarta, 2025",
    photo: "/images/portfolio/4.jpeg",
    position: "bottom",
  },
  {
    groomName: "Satrio",
    brideName: "Anissa",
    place: "Jakarta, 2024",
    photo: "/images/portfolio/3.jpeg",
    position: "bottom",
  },
  {
    groomName: "Indra",
    brideName: "Cinta",
    place: "Jakarta, 2023",
    photo: "/images/portfolio/8.jpeg",
    position: "bottom",
  },
  {
    groomName: "Donny",
    brideName: "Bianca",
    place: "Jakarta, 2025",
    photo: "/images/portfolio/2.jpeg",
    position: "center",
  },
  {
    groomName: "Jimmy",
    brideName: "Figrina",
    place: "Jakarta, 2026",
    photo: "/images/portfolio/9.jpeg",
    position: "center",
  },
];

interface TestimonialItem {
  quote: string;
  groomName: string;
  brideName: string;
  /** Foto pasangan yang memberi testimoni, opsional. */
  photo?: string;
}

const testimonials: TestimonialItem[] = [
  {
    quote:
      "Terima kasih sebesar-besarnya untuk tim Stellar WO. Kami sangat suka dengan kerja tim Kakak-kakak semuanya. Sampai Ibu menyampaikan kepada adik-adik bahwa Nissa sudah dewasa dan mendoakan agar adik-adiknya segera menyusul.Terima kasih atas bantuannya selama acara. Mohon maaf apabila kemarin banyak merepotkan. InsyaAllah, apabila nanti ada yang bertanya mengenai WO yang bagus, Ibu akan merekomendasikan Stellar WO. Salam dari Mama Bride untuk semuanya.",
    groomName: "Satrio",
    brideName: "Anissa",
    photo: "/images/portfolio/3.jpeg",
  },
  {
    quote:
      "Pengalaman yang sangat menyenangkan bersama Stellar WO! Kami dan seluruh keluarga sangat puas dengan kualitas pelayanan yang diberikan. Timnya ramah, responsif, dan sangat membantu selama acara pernikahan kami. Terima kasih sudah mendampingi kami di hari istimewa ini. Semoga Stellar WO semakin sukses dan terus memberikan pelayanan terbaik untuk pasangan-pasangan lainnya!",
    groomName: "Jimmy",
    brideName: "Figrina",
    photo: "/images/portfolio/9.jpeg",
  },
];

export default function CompanyProfile() {
  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    if (heroPhotos.length < 2) return;
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroPhotos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="so-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500&family=Work+Sans:wght@400;500;600&display=swap');

        .so-root {
          --ink: #17241C;
          --ink-soft: #22321F;
          --paper: #FAF7F0;
          --paper-line: #E4DFD1;
          --moss: #5C6E52;
          --brass: #B08D4F;
          --charcoal: #241F1A;
          --cream-text: #F3EFE4;

          font-family: 'Work Sans', sans-serif;
          color: var(--charcoal);
          background: var(--paper);
          line-height: 1.5;
          -webkit-font-smoothing: antialiased;
        }
        .so-root * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .so-root section[id] { scroll-margin-top: 76px; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
        }
        .so-root h1, .so-root h2, .so-root h3 {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 500;
          color: inherit;
          line-height: 1.1;
        }
        .so-root a { color: inherit; text-decoration: none; }
        .so-root section { padding: 96px 24px; }
        .so-root .wrap { max-width: 1080px; margin: 0 auto; }
        .so-root .on-ink { background: var(--ink); color: var(--cream-text); }
        .so-root .eyebrow {
          font-size: 0.9rem;
          color: var(--moss);
          letter-spacing: 0.01em;
        }
        .on-ink .eyebrow { color: var(--brass); }

        /* Nav */
        .so-nav {
          position: sticky; top: 0; z-index: 20;
          background: rgba(250,247,240,0.92);
          backdrop-filter: blur(6px);
          border-bottom: 1px solid var(--paper-line);
        }
        .so-nav .wrap {
          display: flex; align-items: center; justify-content: space-between;
          padding: 5px 24px; max-width: 1080px; margin: 0 auto;
        }
        .so-nav .logo { font-family: 'Cormorant Garamond', serif; font-size: 1.4rem; }
        .so-nav .links { display: flex; gap: 28px; font-size: 0.95rem; }
        .so-nav .links a { border-bottom: 1px solid transparent; padding-bottom: 2px; transition: border-color 0.2s ease; }
        .so-nav .links a:hover, .so-nav .links a:focus-visible { border-color: var(--brass); }
        .so-nav .cta {
          font-size: 0.9rem; border: 1px solid var(--charcoal);
          padding: 8px 18px; border-radius: 999px; transition: background 0.2s ease, color 0.2s ease;
        }
        .so-nav .cta:hover, .so-nav .cta:focus-visible { background: var(--charcoal); color: var(--paper); }
        @media (max-width: 720px) {
          .so-nav .links { display: none; }
        }

        /* Hero */
        .so-hero {
          position: relative;
          min-height: 86vh;
          display: flex; align-items: center;
          overflow: hidden;
        }
        .so-hero .sprig {
          position: absolute; top: -10px; right: 6%;
          width: 90px; height: 170px; color: var(--brass); opacity: 0.55;
          z-index: 2;
        }
        .so-hero .slides { position: absolute; inset: 0; z-index: 0; }
        .so-hero .slides img {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; opacity: 0; transition: opacity 1.4s ease;
        }
        .so-hero .slides img.active { opacity: 1; }
        .so-hero .slides::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(23,36,28,0.72), rgba(23,36,28,0.5) 45%, rgba(23,36,28,0.85));
        }
        .so-hero .content { max-width: 620px; position: relative; z-index: 2; }
        @media (prefers-reduced-motion: reduce) {
          .so-hero .slides img { transition: none; }
        }
        .so-hero h1 {
          font-size: clamp(2.4rem, 5vw, 3.6rem);
          margin-top: 14px;
        }
        .so-hero p.sub {
          margin-top: 22px; font-size: 1.05rem; max-width: 480px; color: #DDD6C4;
        }
        .so-hero .ctas { display: flex; gap: 16px; margin-top: 38px; flex-wrap: wrap; }
        .btn {
          display: inline-block; padding: 13px 28px; border-radius: 999px;
          font-size: 0.95rem; transition: transform 0.15s ease, background 0.2s ease, color 0.2s ease;
        }
        .btn-primary { background: var(--brass); color: var(--ink); }
        .btn-primary:hover, .btn-primary:focus-visible { transform: translateY(-1px); background: #C29E5D; }
        .btn-outline { border: 1px solid #9C9686; color: var(--cream-text); }
        .btn-outline:hover, .btn-outline:focus-visible { border-color: var(--cream-text); }
        .so-hero .anim > * { opacity: 0; transform: translateY(14px); animation: rise 0.7s ease forwards; }
        .so-hero .anim > *:nth-child(1) { animation-delay: 0.05s; }
        .so-hero .anim > *:nth-child(2) { animation-delay: 0.2s; }
        .so-hero .anim > *:nth-child(3) { animation-delay: 0.35s; }
        @keyframes rise { to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) {
          .so-hero .anim > * { animation: none; opacity: 1; transform: none; }
        }

        /* About */
        .so-about {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
        }
        .so-about .grid {
          display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 64px; align-items: center;
        }
        .ph-image {
          aspect-ratio: 4 / 5; border-radius: 2px;
          background: linear-gradient(155deg, #6E7C5F 0%, #3E4A34 55%, #263420 100%);
          position: relative; overflow: hidden;
        }
        .ph-image .sprig { position: absolute; bottom: 18px; left: 18px; width: 60px; height: 110px; color: rgba(255,255,255,0.35); }
        .so-about .stats { display: flex; gap: 40px; margin-top: 32px; flex-wrap: wrap; }
        .so-about .stats .num { font-family: 'Cormorant Garamond', serif; font-size: 2.1rem; color: var(--moss); }
        .so-about .stats .label { font-size: 0.85rem; color: #6B6656; margin-top: 2px; }
        .so-about p { margin-top: 16px; max-width: 46ch; color: #453F35; }
        @media (max-width: 780px) {
          .so-about .grid { grid-template-columns: 1fr; }
        }

        /* Services */
        .so-services .list { margin-top: 48px; }
        .so-services .row {
          display: grid; grid-template-columns: 1fr 1.6fr; gap: 32px;
          padding: 28px 0; border-top: 1px solid var(--paper-line);
        }
        .so-services .row:last-child { border-bottom: 1px solid var(--paper-line); }
        .so-services h3 { font-size: 1.5rem; }
        .so-services p { color: #453F35; max-width: 46ch; }
        @media (max-width: 640px) {
          .so-services .row { grid-template-columns: 1fr; gap: 8px; }
        }

        /* Process */
        .so-process .steps {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; margin-top: 56px;
          position: relative;
        }
        .so-process .steps::before {
          content: ""; position: absolute; top: 18px; left: 0; right: 0; height: 1px;
          background: rgba(243,239,228,0.18);
        }
        .so-process .step .n {
          font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; color: var(--brass);
          background: var(--ink); display: inline-block; padding-right: 14px; position: relative; z-index: 1;
        }
        .so-process .step h3 { margin-top: 14px; font-size: 1.3rem; }
        .so-process .step p { margin-top: 8px; font-size: 0.92rem; color: #C9C2AE; max-width: 32ch; }
        @media (max-width: 780px) {
          .so-process .steps { grid-template-columns: 1fr; gap: 28px; }
          .so-process .steps::before { display: none; }
        }

        /* Portfolio */
        .so-portfolio .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          grid-auto-rows: 210px;
          gap: 14px; margin-top: 48px;
        }
        .so-portfolio .item {
          position: relative; border-radius: 2px; overflow: hidden;
          background: var(--ink-soft);
        }
        .so-portfolio .item.featured { grid-column: span 2; grid-row: span 2; }
        .so-portfolio .item .ph {
          position: absolute; inset: 0;
          background: linear-gradient(140deg, #6E7C5F, #263420);
        }
        .so-portfolio .item .ph-img {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; transition: transform 0.5s ease;
        }
        .so-portfolio .item:hover .ph-img { transform: scale(1.07); }
        .so-portfolio .item::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0) 55%);
          transition: background 0.3s ease;
        }
        .so-portfolio .item:hover::after { background: linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.05) 60%); }
        .so-portfolio .item .cap {
          position: absolute; left: 14px; bottom: 12px; color: #fff; font-size: 0.85rem;
          text-shadow: 0 1px 6px rgba(0,0,0,0.5); transition: transform 0.3s ease;
        }
        .so-portfolio .item:hover .cap { transform: translateY(-2px); }
        .so-portfolio .item .cap .place { display: block; font-size: 0.75rem; opacity: 0.85; }
        @media (max-width: 720px) {
          .so-portfolio .grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 170px; }
          .so-portfolio .item.featured { grid-column: span 2; grid-row: span 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .so-portfolio .item .ph-img, .so-portfolio .item::after, .so-portfolio .item .cap { transition: none; }
          .so-portfolio .item:hover .ph-img { transform: none; }
        }

        /* Testimonials */
        .so-testi .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; margin-top: 48px; }
        .so-testi blockquote {
          border-left: 2px solid var(--brass); padding-left: 22px;
          font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 1.35rem;
          color: var(--cream-text);
        }
        .so-testi cite { display: flex; align-items: center; gap: 10px; margin-top: 16px; font-style: normal; font-size: 0.85rem; color: var(--brass); }
        .so-testi .avatar { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; background: rgba(243,239,228,0.12); }
        @media (max-width: 720px) { .so-testi .grid { grid-template-columns: 1fr; } }

        /* Contact */
        .so-contact { text-align: center; }
        .so-contact h2 { font-size: clamp(1.9rem, 4vw, 2.6rem); max-width: 20ch; margin: 14px auto 0; }
        .so-contact p.lead { max-width: 46ch; margin: 18px auto 0; color: #453F35; }
        .so-contact .btn { margin-top: 34px; }
        .so-contact .details {
          margin-top: 36px; display: flex; justify-content: center; gap: 28px;
          font-size: 0.9rem; color: #6B6656; flex-wrap: wrap;
        }

        /* Footer */
        .so-footer .wrap {
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 16px; padding: 40px 24px;
        }
        .so-footer .logo { font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; }
        .so-footer nav { display: flex; gap: 22px; font-size: 0.88rem; color: #C9C2AE; }
        .so-footer .bottom {
          border-top: 1px solid rgba(243, 239, 228, 0.12);
          padding: 20px 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .so-footer .copy {
          font-size: 0.8rem;
          color: #A9A38F;
        }

        .so-footer .credit {
          font-size: 0.75rem;
          color: #A9A38F;
        }

        .so-footer .credit a {
          color: var(--brass);
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .so-footer .credit a:hover {
          color: var(--cream-text);
        }
      `}</style>

      {/* NAV */}
      <header className="so-nav">
        <div className="wrap">
          {/* <span className="logo">{DATA.brand}</span> */}
          <span className="logo">
            <img src={DATA.brandLogo} alt="" className="w-15" />
          </span>
          <nav className="links">
            <a href="#tentang">Tentang</a>
            <a href="#layanan">Layanan</a>
            <a href="#portofolio">Portofolio</a>
            <a href="#kontak">Kontak</a>
          </nav>
          <a className="cta" href={waLink(WA_MESSAGE)} target="_blank">
            Konsultasi
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="so-hero on-ink">
        {heroPhotos.length > 0 && (
          <div className="slides">
            {heroPhotos.map((photo, index) => (
              <img
                key={photo.src}
                src={photo.src}
                alt=""
                aria-hidden="true"
                className={index === heroSlide ? "active" : ""}
                style={{ objectPosition: photo.position ?? "center" }}
              />
            ))}
          </div>
        )}
        <SprigMotif className="sprig" />
        <div className="wrap content anim">
          <p className="eyebrow">{DATA.tagline}</p>
          <h1>
            Hari yang kamu bayangkan,
            <br />
            kami yang wujudkan.
          </h1>
          <p className="sub">
            Kami mendampingi perencanaan pernikahan dari konsep sampai hari-H,
            supaya kalian bisa fokus menikmati momennya — bukan sibuk mengurus
            detail teknis.
          </p>
          <div className="ctas">
            <a
              className="btn btn-primary"
              href={waLink(WA_MESSAGE)}
              target="_blank"
            >
              Konsultasi Gratis
            </a>
            <a className="btn btn-outline" href="#portofolio">
              Lihat Portofolio
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="tentang" className="so-about">
        <span className="logo">
          <img src={DATA.brandLogo} alt="" className="w-60" />
        </span>
        <div className="wrap grid">
          <div className="ph-image">
            {DATA.teamPhoto && (
              <img
                src={DATA.teamPhoto}
                alt="Tim Stellar Organizer"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: DATA.teamPhotoPosition,
                }}
              />
            )}
            <SprigMotif className="sprig" />
          </div>
          <div>
            <p className="eyebrow">Tentang Kami</p>
            <h2 style={{ fontSize: "2.1rem", marginTop: 10 }}>
              Direncanakan dengan tenang, dirayakan tanpa beban.
            </h2>
            <p>
              Stellar Organizer percaya bahwa pernikahan bukan sekadar sebuah
              acara. Ia adalah sebuah momen yang akan selalu diingat dan proses
              menuju ke sana seharusnya sama berartinya.
            </p>
            <p>
              Sejak 2023, kami mendampingi pasangan dalam merencanakan dan
              mewujudkan pernikahan yang personal, terarah, dan penuh perhatian
              pada setiap detail.
            </p>
            <p>
              Kami memulai dari cerita kalian, memahami apa yang penting bagi
              kalian, menerjemahkan visi tersebut menjadi konsep dan rencana
              yang matang, lalu memastikan setiap keputusan tetap selaras dengan
              prioritas, waktu, dan investasi yang telah dipersiapkan.
            </p>
            <p>
              Dengan perencanaan yang tepat dan pendampingan yang menyeluruh,
              kalian hadir di hari pernikahan bukan untuk mengurus acara—tetapi
              untuk benar-benar menikmatinya.
            </p>
            <div className="stats">
              <div>
                <div className="num">75+</div>
                <div className="label">Pernikahan diselenggarakan</div>
              </div>
              <div>
                <div className="num">3</div>
                <div className="label">Tahun pengalaman</div>
              </div>
              <div>
                <div className="num">5</div>
                <div className="label">Kota di Indonesia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="layanan" className="so-services">
        <div className="wrap">
          <p className="eyebrow">Layanan</p>
          <h2 style={{ fontSize: "2.1rem", marginTop: 10, maxWidth: "20ch" }}>
            Bantuan sesuai kebutuhan kalian, bukan paket satu ukuran untuk
            semua.
          </h2>
          <div className="list">
            {services.map((s) => (
              <div className="row" key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="so-process on-ink">
        <div className="wrap">
          <p className="eyebrow">Proses Kerja</p>
          <h2 style={{ fontSize: "2.1rem", marginTop: 10 }}>
            Empat langkah menuju hari-H.
          </h2>
          <div className="steps">
            {steps.map((s) => (
              <div className="step" key={s.n}>
                <span className="n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portofolio" className="so-portfolio">
        <div className="wrap">
          <p className="eyebrow">Portofolio</p>
          <h2 style={{ fontSize: "2.1rem", marginTop: 10 }}>
            Beberapa hari bahagia yang pernah kami dampingi.
          </h2>
          <div className="grid">
            {portfolio.map((p, index) => (
              <div
                className={`item${index === 0 ? " featured" : ""}`}
                key={`${p.groomName}-${p.brideName}`}
              >
                {p.photo ? (
                  <img
                    className="ph-img"
                    src={p.photo}
                    alt={`Pernikahan ${p.groomName} & ${p.brideName}`}
                    style={{ objectPosition: p.position ?? "center" }}
                  />
                ) : (
                  <div className="ph" />
                )}
                <div className="cap">
                  Pernikahan {p.groomName} & {p.brideName}
                  <span className="place">{p.place}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="so-testi on-ink">
        <div className="wrap">
          <p className="eyebrow">Kata Mereka</p>
          <div className="grid">
            {testimonials.map((t) => (
              <blockquote key={`${t.groomName}-${t.brideName}`}>
                "{t.quote}"
                <cite>
                  {t.photo ? (
                    <img
                      className="avatar"
                      src={t.photo}
                      alt={`${t.groomName} & ${t.brideName}`}
                    />
                  ) : null}
                  {t.groomName} & {t.brideName}
                </cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontak" className="so-contact">
        <div className="wrap">
          <p className="eyebrow">Kontak</p>
          <h2>Yuk, mulai rencanakan hari bahagia kalian.</h2>
          <p className="lead">
            Ceritakan tanggal, venue, dan gambaran acara yang kalian mau — kami
            balas dalam 1x24 jam dengan langkah selanjutnya.
          </p>
          <a
            className="btn btn-primary"
            style={{ color: "#17241C" }}
            href={waLink(WA_MESSAGE)}
            target="_blank"
          >
            Chat via WhatsApp
          </a>
          <div className="details">
            <span>{DATA.email}</span>
            <span>{DATA.instagram}</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="so-footer on-ink">
        <div className="wrap">
          {/* <span className="logo">{DATA.brand}</span> */}
          <span className="logo">
            <img src={DATA.brandLogo} alt="" className="w-15" />
          </span>
          <nav>
            <a href="#tentang">Tentang</a>
            <a href="#layanan">Layanan</a>
            <a href="#portofolio">Portofolio</a>
            <a href="#kontak">Kontak</a>
          </nav>
        </div>
        <div className="bottom">
          <span className="copy">
            © {new Date().getFullYear()} {DATA.brand}. Seluruh hak cipta
            dilindungi.
          </span>

          <span className="credit">
            Made by{" "}
            <a
              href="https://www.instagram.com/harvensnjaya/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Harven Sanjaya
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
