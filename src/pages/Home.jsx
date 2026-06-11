import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Home as HomeIcon,
  Building2,
  Palette,
  Sofa,
  Layers,
  Star,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Award,
  Users,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Eye,
  Hammer,
  Leaf,
  Shield,
  Instagram,
  Facebook,
  Twitter,
  HeartHandshake,
  PhoneCall,
} from "lucide-react";

/* ─────────────── DATA ─────────────── */

const services = [
  {
    icon: <HomeIcon className="w-8 h-8" />,
    title: "Residential Design",
    desc: "Transforming homes into personalised sanctuaries — from cozy apartments to sprawling villas.",
    tags: ["2BHK / 3BHK", "Villas", "Apartments"],
    color: "#7C3AED",
    bg: "#F5F3FF",
    light: "#EDE9FE",
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Commercial Spaces",
    desc: "Crafting inspiring offices, showrooms & retail environments that elevate brand identity.",
    tags: ["Offices", "Showrooms", "Retail"],
    color: "#0F766E",
    bg: "#F0FDFA",
    light: "#CCFBF1",
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: "Interior Styling",
    desc: "Curated colour palettes, materials & furniture selection for a cohesive aesthetic narrative.",
    tags: ["Colour", "Materials", "Furniture"],
    color: "#B45309",
    bg: "#FFFBEB",
    light: "#FEF3C7",
  },
  {
    icon: <Sofa className="w-8 h-8" />,
    title: "Modular Furniture",
    desc: "Bespoke modular kitchens, wardrobes & storage units crafted for elegance and functionality.",
    tags: ["Kitchens", "Wardrobes", "Storage"],
    color: "#BE123C",
    bg: "#FFF1F2",
    light: "#FFE4E6",
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: "False Ceiling & Lighting",
    desc: "Dramatic ceiling designs paired with layered lighting strategies that set the perfect mood.",
    tags: ["Gypsum", "POP", "Lighting"],
    color: "#1E40AF",
    bg: "#EFF6FF",
    light: "#DBEAFE",
  },
  {
    icon: <Hammer className="w-8 h-8" />,
    title: "Turnkey Execution",
    desc: "End-to-end project delivery — design to handover — with zero compromise on quality.",
    tags: ["3D Design", "Execution", "Handover"],
    color: "#065F46",
    bg: "#ECFDF5",
    light: "#D1FAE5",
  },
];

const stats = [
  {
    value: "500+",
    label: "Projects Completed",
    icon: <Award className="w-6 h-6" />,
  },
  {
    value: "12+",
    label: "Years Experience",
    icon: <Clock className="w-6 h-6" />,
  },
  {
    value: "1200+",
    label: "Happy Clients",
    icon: <Users className="w-6 h-6" />,
  },
  { value: "4.9★", label: "Client Rating", icon: <Star className="w-6 h-6" /> },
];

const portfolioItems = [
  // [url, label, tag, layout]
  // layout: "big"=2col+2row, "wide"=2col, "tall"=2row, "normal"=1x1
  {
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
    label: "Living Room",
    tag: "Residential",
    layout: "big",
  },
  {
    url: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    label: "Master Bedroom",
    tag: "Residential",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    label: "Modular Kitchen",
    tag: "Kitchen",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
    label: "Luxury Bathroom",
    tag: "Bathroom",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80",
    label: "Dining Area",
    tag: "Residential",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    label: "Luxury Villa",
    tag: "Residential",
    layout: "wide",
  },
  {
    url: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=800&q=80",
    label: "False Ceiling",
    tag: "Ceiling",
    layout: "tall",
  },
  {
    url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    label: "Bedroom Suite",
    tag: "Residential",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    label: "Home Office",
    tag: "Commercial",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    label: "Modern Lounge",
    tag: "Commercial",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800&q=80",
    label: "Wardrobe",
    tag: "Furniture",
    layout: "wide",
  },
  {
    url: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80",
    label: "Kids Room",
    tag: "Residential",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80",
    label: "Minimalist Room",
    tag: "Residential",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1565183997392-2f6f122e5912?w=800&q=80",
    label: "Wooden Flooring",
    tag: "Flooring",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    label: "Workspace",
    tag: "Commercial",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=800&q=80",
    label: "Modern Office",
    tag: "Commercial",
    layout: "wide",
  },
  {
    url: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80",
    label: "Luxury Suite",
    tag: "Hospitality",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
    label: "Open Kitchen",
    tag: "Kitchen",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    label: "Accent Wall",
    tag: "Residential",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    label: "Retail Interior",
    tag: "Commercial",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    label: "Sofa Set",
    tag: "Furniture",
    layout: "wide",
  },
  {
    url: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&q=80",
    label: "Pooja Room",
    tag: "Residential",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=800&q=80",
    label: "Balcony Design",
    tag: "Outdoor",
    layout: "normal",
  },
  {
    url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    label: "Study Room",
    tag: "Residential",
    layout: "wide",
  },
];

const tagColors = {
  Residential: { bg: "#EDE9FE", color: "#6D28D9" },
  Kitchen: { bg: "#FEF3C7", color: "#92400E" },
  Bathroom: { bg: "#DBEAFE", color: "#1E40AF" },
  Commercial: { bg: "#D1FAE5", color: "#065F46" },
  Ceiling: { bg: "#FFE4E6", color: "#BE123C" },
  Furniture: { bg: "#CCFBF1", color: "#0F766E" },
  Hospitality: { bg: "#FEE2E2", color: "#991B1B" },
  Outdoor: { bg: "#ECFDF5", color: "#065F46" },
  Flooring: { bg: "#F1F5F9", color: "#334155" },
};

const layoutStyle = {
  big: { gridColumn: "span 2", gridRow: "span 2" },
  wide: { gridColumn: "span 2", gridRow: "span 1" },
  tall: { gridColumn: "span 1", gridRow: "span 2" },
  normal: { gridColumn: "span 1", gridRow: "span 1" },
};

const testimonials = [
  {
    name: "Rahul Sharma",
    location: "Delhi",
    text: "S2 Urban Gaze transformed our 3BHK into a dream home. Every corner speaks elegance. The team's attention to detail is unmatched!",
    rating: 5,
    init: "RS",
    color: "#7C3AED",
    bg: "#EDE9FE",
  },
  {
    name: "Priya Mehta",
    location: "Mumbai",
    text: "Our office looks like something out of a design magazine. Clients love it, team morale is up. Worth every rupee!",
    rating: 5,
    init: "PM",
    color: "#0F766E",
    bg: "#CCFBF1",
  },
  {
    name: "Anjali Kapoor",
    location: "Bangalore",
    text: "From 3D designs to final execution — seamless, professional, and stunning results. S2 Urban Gaze is top-notch.",
    rating: 5,
    init: "AK",
    color: "#B45309",
    bg: "#FEF3C7",
  },
];

const faqs = [
  {
    q: "What interior design services do you offer?",
    a: "We offer end-to-end interior design services including residential design (2BHK, 3BHK, villas), commercial spaces (offices, showrooms), modular kitchens, wardrobes, false ceilings, lighting design, and complete turnkey project execution.",
  },
  {
    q: "How long does a typical interior project take?",
    a: "Project timelines vary by scope. A 2BHK interior design and execution typically takes 45–60 days. Larger projects like villas or commercial spaces may take 3–6 months. We provide a detailed timeline during the initial consultation.",
  },
  {
    q: "Do you provide 3D visualisation before execution?",
    a: "Absolutely. Every project includes detailed 3D designs so you can visualise exactly how your space will look before a single nail is hammered. We revise until you're completely satisfied.",
  },
  {
    q: "What is your pricing structure?",
    a: "Pricing depends on the scope, materials chosen, and project size. We offer transparent, itemised quotations with no hidden charges. Book a free consultation and we'll provide a customised estimate.",
  },
  {
    q: "Do you handle both residential and commercial projects?",
    a: "Yes — our team is equally experienced in transforming homes and creating impactful commercial environments. We've executed projects across apartments, villas, offices, retail spaces, and hospitality venues.",
  },
  {
    q: "What areas do you currently serve?",
    a: "We currently operate across major metro cities. Contact us with your location and we'll confirm availability. We're rapidly expanding our footprint across India.",
  },
];

/* ─────────────── LIGHTBOX ─────────────── */
function Lightbox({ images, activeIndex, onClose, onPrev, onNext }) {
  const item = images[activeIndex];
  const tc = tagColors[item.tag] || { bg: "#F1F5F9", color: "#334155" };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0,0,0,0.88)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        animation: "lbFadeIn .2s ease both",
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: 18,
          right: 18,
          background: "rgba(255,255,255,.12)",
          border: "1.5px solid rgba(255,255,255,.25)",
          borderRadius: "50%",
          width: 42,
          height: 42,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          cursor: "pointer",
          fontSize: 20,
          lineHeight: 1,
        }}
      >
        ✕
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        style={{
          position: "absolute",
          left: 16,
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(255,255,255,.12)",
          border: "1.5px solid rgba(255,255,255,.25)",
          borderRadius: "50%",
          width: 46,
          height: 46,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          cursor: "pointer",
          fontSize: 26,
        }}
      >
        ‹
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        style={{
          position: "absolute",
          right: 16,
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(255,255,255,.12)",
          border: "1.5px solid rgba(255,255,255,.25)",
          borderRadius: "50%",
          width: 46,
          height: 46,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          cursor: "pointer",
          fontSize: 26,
        }}
      >
        ›
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 860,
          width: "100%",
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 32px 80px rgba(0,0,0,.6)",
          animation: "lbSlideUp .25s ease both",
        }}
      >
        <img
          src={item.url}
          alt={item.label}
          style={{
            width: "100%",
            maxHeight: "75vh",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            background: "#1a1a2e",
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontSize: ".7rem",
                fontWeight: 800,
                padding: "3px 10px",
                borderRadius: 9999,
                background: tc.bg,
                color: tc.color,
              }}
            >
              {item.tag}
            </span>
            <span
              style={{ color: "#fff", fontWeight: 700, fontSize: ".95rem" }}
            >
              {item.label}
            </span>
          </div>
          <span style={{ color: "rgba(255,255,255,.4)", fontSize: ".82rem" }}>
            {activeIndex + 1} / {images.length}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── BENTO CARD ─────────────── */
function BentoCard({ item, index, onOpen }) {
  const tc = tagColors[item.tag] || { bg: "#F1F5F9", color: "#334155" };
  const ls = layoutStyle[item.layout] || layoutStyle.normal;

  return (
    <div
      onClick={() => onOpen(index)}
      style={{
        ...ls,
        position: "relative",
        overflow: "hidden",
        borderRadius: 18,
        cursor: "pointer",
        background: "#f1f5f9",
      }}
      className="bento-card"
    >
      <img
        src={item.url}
        alt={item.label}
        className="bento-img"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          transition: "transform .55s cubic-bezier(.25,.46,.45,.94)",
        }}
      />
      {/* zoom icon */}
      <div
        className="bento-zoom"
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          background: "rgba(255,255,255,.9)",
          color: "#7C3AED",
          borderRadius: "50%",
          width: 36,
          height: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0,
          transform: "scale(.8)",
          transition: "opacity .25s, transform .25s",
          boxShadow: "0 4px 12px rgba(0,0,0,.15)",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <circle cx="11" cy="11" r="6" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" />
          <line x1="11" y1="8" x2="11" y2="14" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      </div>
      {/* overlay */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background:
            "linear-gradient(to top,rgba(0,0,0,.62) 0%,transparent 100%)",
          padding: "12px 14px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <span
          style={{
            display: "inline-block",
            alignSelf: "flex-start",
            fontSize: ".68rem",
            fontWeight: 800,
            padding: "3px 10px",
            borderRadius: 9999,
            background: tc.bg,
            color: tc.color,
            letterSpacing: ".04em",
          }}
        >
          {item.tag}
        </span>
        <span style={{ fontSize: ".9rem", fontWeight: 700, color: "#fff" }}>
          {item.label}
        </span>
      </div>
    </div>
  );
}

/* ─────────────── FAQ ITEM ─────────────── */
function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`faq-item ${open ? "faq-open" : ""}`}
      onClick={() => setOpen(!open)}
    >
      <div className="faq-header">
        <div className="faq-num">{String(index + 1).padStart(2, "0")}</div>
        <span className="faq-q">{q}</span>
        <div className="faq-chevron">
          {open ? (
            <ChevronUp className="w-5 h-5 text-violet-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
      </div>
      <div className={`faq-body ${open ? "faq-open-body" : ""}`}>
        <p className="faq-ans">{a}</p>
      </div>
    </div>
  );
}

/* ─────────────── HOME ─────────────── */
export default function Home() {
  const navigate = useNavigate();
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const prevImage = () =>
    setLightbox((i) => (i - 1 + portfolioItems.length) % portfolioItems.length);
  const nextImage = () => setLightbox((i) => (i + 1) % portfolioItems.length);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');
        *,*::before,*::after { box-sizing:border-box; }
        body { margin:0; padding:0; background:#FAFAF8; font-family:'DM Sans',sans-serif; }

        @keyframes lbFadeIn  { from { opacity:0; } to { opacity:1; } }
        @keyframes lbSlideUp { from { opacity:0; transform:translateY(20px) scale(.97); } to { opacity:1; transform:translateY(0) scale(1); } }

        @keyframes blob { 0%,100%{ transform:translate(0,0) scale(1); } 33%{ transform:translate(20px,-30px) scale(1.06); } 66%{ transform:translate(-12px,12px) scale(0.95); } }
        .blob  { animation:blob 10s infinite ease-in-out; }
        .bd2   { animation-delay:3s; }
        .bd4   { animation-delay:6s; }

        @keyframes fadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
        .fu  { animation:fadeUp .8s ease both; }
        .fu2 { animation:fadeUp .8s .15s ease both; }
        .fu3 { animation:fadeUp .8s .3s ease both; }
        .fu4 { animation:fadeUp .8s .45s ease both; }

        .brand-pill      { display:inline-flex; align-items:center; gap:7px; background:#F5F3FF; color:#6D28D9; border:1.5px solid #DDD6FE; border-radius:9999px; padding:6px 16px; font-size:.73rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; }
        .brand-dot       { width:7px; height:7px; border-radius:50%; background:#7C3AED; }
        .brand-pill-dark { display:inline-flex; align-items:center; gap:7px; background:rgba(255,255,255,.12); backdrop-filter:blur(8px); border:1.5px solid rgba(255,255,255,.3); border-radius:9999px; padding:6px 16px; font-size:.73rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#fff; }
        .brand-dot-dark  { width:7px; height:7px; border-radius:50%; background:#C4B5FD; box-shadow:0 0 6px #A78BFA; }
        .sec-label       { display:inline-flex; align-items:center; gap:6px; background:#F5F3FF; color:#6D28D9; border:1.5px solid #DDD6FE; border-radius:9999px; padding:6px 16px; font-size:.73rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; margin-bottom:1.2rem; }

        /* ── Bento grid ── */
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 220px;
          gap: 10px;
        }
        .bento-card:hover .bento-img  { transform: scale(1.08); }
        .bento-card:hover .bento-zoom { opacity:1 !important; transform:scale(1) !important; }

        /* ── Service cards ── */
        .svc-card { background:#fff; border-radius:22px; padding:30px; border:1.5px solid #F1F5F9; box-shadow:0 2px 12px rgba(0,0,0,.04); transition:transform .35s, box-shadow .35s, border-color .35s; }
        .svc-card:hover { transform:translateY(-10px); box-shadow:0 24px 56px rgba(124,58,237,.1); border-color:#C4B5FD; }
        .svc-card:hover .svc-icon { transform:scale(1.12) rotate(5deg); }
        .svc-icon { width:60px; height:60px; border-radius:16px; display:flex; align-items:center; justify-content:center; margin-bottom:18px; transition:transform .3s; }

        /* ── Stat cards ── */
        .stat-card { background:rgba(255,255,255,.13); backdrop-filter:blur(14px); border-radius:22px; padding:28px; text-align:center; border:1.5px solid rgba(255,255,255,.25); transition:background .3s, transform .3s; }
        .stat-card:hover { background:rgba(255,255,255,.22); transform:translateY(-6px); }

        /* ── Testimonial cards ── */
        .testi-card { background:#fff; border-radius:22px; padding:28px; border:1.5px solid #F1F5F9; box-shadow:0 2px 14px rgba(0,0,0,.05); transition:box-shadow .35s, transform .35s; }
        .testi-card:hover { box-shadow:0 20px 50px rgba(124,58,237,.1); transform:translateY(-6px); }

        /* ── FAQ ── */
        .faq-item { background:#fff; border:1.5px solid #F1F5F9; border-radius:18px; overflow:hidden; cursor:pointer; transition:border-color .3s, box-shadow .3s; user-select:none; }
        .faq-item:hover, .faq-open { border-color:#C4B5FD; box-shadow:0 8px 28px rgba(124,58,237,.1); }
        .faq-header { display:flex; align-items:center; gap:14px; padding:20px 22px; }
        .faq-num { min-width:36px; height:36px; flex-shrink:0; background:linear-gradient(135deg,#7C3AED,#6D28D9); color:#fff; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:.78rem; font-weight:900; letter-spacing:.04em; }
        .faq-q { flex:1; font-weight:700; font-size:.95rem; color:#111827; line-height:1.4; }
        .faq-chevron { flex-shrink:0; }
        .faq-body { max-height:0; overflow:hidden; padding:0 22px; transition:max-height .4s cubic-bezier(.4,0,.2,1), padding .3s; }
        .faq-open-body { max-height:220px; padding:0 22px 20px; }
        .faq-ans { font-size:.9rem; color:#6B7280; line-height:1.75; margin:0; border-left:3px solid #DDD6FE; padding-left:16px; }

        /* ── Process ── */
        .step-card { background:#fff; border-radius:20px; padding:26px; border:1.5px solid #F1F5F9; text-align:center; transition:box-shadow .3s, transform .3s; }
        .step-card:hover { box-shadow:0 16px 40px rgba(124,58,237,.1); transform:translateY(-6px); }
        .step-num { width:52px; height:52px; border-radius:50%; margin:0 auto 16px; background:linear-gradient(135deg,#7C3AED,#5B21B6); color:#fff; display:flex; align-items:center; justify-content:center; font-size:1.2rem; font-weight:900; }

        .tbadge { display:inline-flex; align-items:center; gap:8px; background:#fff; border:1.5px solid #DDD6FE; border-radius:9999px; padding:8px 18px; font-size:.82rem; font-weight:700; color:#374151; box-shadow:0 2px 8px rgba(0,0,0,.04); transition:all .22s; }
        .tbadge:hover { border-color:#A78BFA; box-shadow:0 4px 14px rgba(124,58,237,.14); }
        .wave-bottom { position:relative; margin-bottom:-2px; }
      `}</style>

      <div className="text-gray-800">
        {/* ══ HERO ══ */}
        <section
          className="relative bg-white overflow-hidden"
          style={{
            background: "linear-gradient(135deg,#FAFAF8 0%,#F5F3FF 100%)",
          }}
        >
          <div
            className="absolute top-10 left-10 w-80 h-80 rounded-full blur-3xl opacity-40 blob"
            style={{ background: "#EDE9FE" }}
          />
          <div
            className="absolute top-36 right-14 w-96 h-96 rounded-full blur-3xl opacity-30 blob bd2"
            style={{ background: "#DDD6FE" }}
          />
          <div
            className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full blur-3xl opacity-25 blob bd4"
            style={{ background: "#C4B5FD" }}
          />

          <div className="max-w-7xl mx-auto px-6 md:px-14 py-24 relative z-10 flex flex-col md:flex-row items-center gap-14">
            <div className="md:w-1/2 fu">
              <div className="brand-pill mb-6">
                <div className="brand-dot" />
                S2 Urban Gaze Interior
              </div>
              <h1
                className="text-5xl md:text-6xl font-black leading-[1.06] mb-6 text-gray-900"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Spaces That{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Tell Your Story
                </span>
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mb-9 fu2">
                S2 Urban Gaze crafts refined, functional interiors for modern
                homes and commercial spaces — where every detail is a deliberate
                design decision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 fu3">
                <a
                  href="#portfolio"
                  className="group inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-2xl shadow-xl transition-all hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg,#7C3AED,#6D28D9)",
                  }}
                >
                  <Eye className="w-5 h-5" />
                  <span>View Portfolio</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="tel:6362886415"
                  className="inline-flex items-center gap-2 border-2 font-bold px-8 py-4 rounded-2xl transition-all"
                  style={{ borderColor: "#7C3AED", color: "#7C3AED" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#7C3AED";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#7C3AED";
                  }}
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Free Consultation</span>
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-5 fu4">
                {[
                  {
                    i: (
                      <CheckCircle
                        className="w-4 h-4"
                        style={{ color: "#7C3AED" }}
                      />
                    ),
                    t: "3D Design Included",
                  },
                  {
                    i: (
                      <Shield
                        className="w-4 h-4"
                        style={{ color: "#0F766E" }}
                      />
                    ),
                    t: "Quality Guaranteed",
                  },
                  {
                    i: (
                      <Leaf className="w-4 h-4" style={{ color: "#065F46" }} />
                    ),
                    t: "Eco-Friendly Materials",
                  },
                ].map(({ i, t }) => (
                  <div
                    key={t}
                    className="flex items-center gap-2 text-sm font-semibold text-gray-500"
                  >
                    {i}
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:w-1/2 flex justify-center fu2">
              <div className="relative">
                <div
                  className="absolute -inset-4 rounded-[32px] opacity-20 blur-xl"
                  style={{
                    background: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                />
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85"
                  alt="Luxury Interior Design"
                  style={{
                    width: "100%",
                    maxWidth: 500,
                    height: 400,
                    objectFit: "cover",
                    borderRadius: 28,
                    boxShadow: "0 32px 80px rgba(124,58,237,.22)",
                    border: "3px solid #DDD6FE",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 24,
                    left: -24,
                    background: "#fff",
                    borderRadius: 16,
                    padding: "14px 18px",
                    boxShadow: "0 12px 36px rgba(0,0,0,.12)",
                    border: "1.5px solid #EDE9FE",
                    minWidth: 180,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: "#F5F3FF" }}
                    >
                      <Sparkles
                        className="w-5 h-5"
                        style={{ color: "#7C3AED" }}
                      />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold">
                        Delivery
                      </p>
                      <p className="text-sm font-black text-gray-900">
                        45-Day Handover
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: 24,
                    right: -20,
                    background: "#fff",
                    borderRadius: 16,
                    padding: "12px 16px",
                    boxShadow: "0 12px 32px rgba(0,0,0,.1)",
                    border: "1.5px solid #EDE9FE",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                    <span className="font-black text-gray-900">4.9</span>
                    <span className="text-xs text-gray-400 font-medium">
                      / 5.0
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 font-semibold text-center">
                    1200+ Clients
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="wave-bottom">
            <svg
              viewBox="0 0 1440 70"
              className="w-full h-14"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0,35 C480,70 960,0 1440,35 L1440,70 L0,70 Z"
                fill="#F5F3FF"
              />
            </svg>
          </div>
        </section>

        {/* ══ STATS ══ */}
        <section
          className="relative py-20 px-6 text-white overflow-hidden"
          style={{
            background: "linear-gradient(135deg,#7C3AED,#5B21B6,#4C1D95)",
          }}
        >
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl opacity-10" />
          <div
            className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-3xl opacity-10"
            style={{ background: "#A78BFA" }}
          />
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <div className="brand-pill-dark">
                  <div className="brand-dot-dark" />
                  S2 Urban Gaze Interior
                </div>
              </div>
              <h2
                className="text-3xl sm:text-5xl font-black mb-3"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Numbers Speak for Us
              </h2>
              <p className="text-purple-200 text-lg max-w-md mx-auto">
                Delivering design excellence across India since 2013.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map(({ value, label, icon }) => (
                <div key={label} className="stat-card">
                  <div className="flex justify-center mb-3 text-purple-200">
                    {icon}
                  </div>
                  <div
                    className="text-4xl sm:text-5xl font-black mb-2 bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(to bottom,#fff,#C4B5FD)",
                    }}
                  >
                    {value}
                  </div>
                  <div className="text-purple-200 text-xs font-bold uppercase tracking-widest">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ SERVICES ══ */}
        <section
          className="py-24 px-6 md:px-14"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="sec-label justify-center">
                <Palette className="w-4 h-4" />
                Our Services
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                What We{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Create
                </span>
              </h2>
              <p className="text-xl text-gray-500 max-w-xl mx-auto">
                From concept to handover — a full spectrum of interior design
                services.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map(({ icon, title, desc, tags, color, bg, light }) => (
                <div key={title} className="svc-card">
                  <div
                    className="svc-icon"
                    style={{ background: light, color }}
                  >
                    {React.cloneElement(icon, { style: { color } })}
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-3">
                    {title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">
                    {desc}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ background: light, color }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ PORTFOLIO — BENTO GRID ══ */}
        <section id="portfolio" className="py-24 px-6 md:px-14 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
              <div>
                <div className="sec-label">
                  <Eye className="w-4 h-4" />
                  Portfolio
                </div>
                <h2
                  className="text-4xl md:text-5xl font-black text-gray-900"
                  style={{ fontFamily: "'Playfair Display',serif" }}
                >
                  Our{" "}
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg,#7C3AED,#5B21B6)",
                    }}
                  >
                    Latest Work
                  </span>
                </h2>
                <p
                  className="mt-2 text-xs font-black uppercase tracking-widest"
                  style={{ color: "#A78BFA", letterSpacing: ".12em" }}
                >
                  S2 Urban Gaze Interior
                </p>
              </div>
              <p className="text-gray-400 max-w-xs text-sm leading-relaxed">
                24 curated projects showcasing our signature blend of elegance
                and function.
              </p>
            </div>

            <div className="bento-grid">
              {portfolioItems.map((item, i) => (
                <BentoCard
                  key={i}
                  item={item}
                  index={i}
                  onOpen={openLightbox}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ══ PROCESS ══ */}
        <section
          className="py-24 px-6 md:px-14"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <Sparkles className="w-4 h-4" />
                Our Process
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                How We{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Work
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  n: "01",
                  title: "Consultation",
                  desc: "Free site visit & requirement understanding.",
                },
                {
                  n: "02",
                  title: "3D Design",
                  desc: "Detailed 3D visualisation & material mood boards.",
                },
                {
                  n: "03",
                  title: "Approval",
                  desc: "Revisions until you love every corner of the design.",
                },
                {
                  n: "04",
                  title: "Execution",
                  desc: "Turnkey execution with quality checks at every stage.",
                },
              ].map(({ n, title, desc }) => (
                <div key={n} className="step-card">
                  <div className="step-num">{n}</div>
                  <h3 className="text-base font-black text-gray-900 mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ ABOUT ══ */}
        <section
          id="about"
          className="relative py-24 px-6 md:px-14 bg-white overflow-hidden"
        >
          <div
            className="absolute top-16 left-0 w-72 h-72 rounded-full blur-3xl opacity-15 blob"
            style={{ background: "#EDE9FE" }}
          />
          <div
            className="absolute bottom-16 right-0 w-72 h-72 rounded-full blur-3xl opacity-15 blob bd2"
            style={{ background: "#DDD6FE" }}
          />
          <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <div
                  className="absolute -inset-4 rounded-[32px] opacity-20 blur-xl"
                  style={{
                    background: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                />
                <img
                  src="https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80"
                  alt="Interior Design Studio"
                  style={{
                    width: "100%",
                    maxWidth: 440,
                    height: 340,
                    objectFit: "cover",
                    borderRadius: 28,
                    boxShadow: "0 20px 56px rgba(124,58,237,.18)",
                    border: "3px solid #DDD6FE",
                  }}
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="sec-label">
                <Leaf className="w-4 h-4" />
                About S2 Urban Gaze Interior
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-6"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Design With{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Purpose
                </span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                S2 Urban Gaze Interior is a premium design & execution studio
                with over a decade of experience in crafting spaces that
                resonate with personality and purpose. We work with residential
                and commercial clients across India.
              </p>
              <p className="text-gray-400 leading-relaxed mb-9">
                From elegant living rooms to high-performance offices, we blend
                aesthetics with function — delivering spaces that are beautiful
                to live in and built to last.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  {
                    i: (
                      <Award className="w-4 h-4" style={{ color: "#7C3AED" }} />
                    ),
                    t: "Award-Winning Studio",
                  },
                  {
                    i: (
                      <Shield
                        className="w-4 h-4"
                        style={{ color: "#7C3AED" }}
                      />
                    ),
                    t: "Quality Guarantee",
                  },
                  {
                    i: (
                      <Users className="w-4 h-4" style={{ color: "#7C3AED" }} />
                    ),
                    t: "Expert Team",
                  },
                  {
                    i: (
                      <Leaf className="w-4 h-4" style={{ color: "#7C3AED" }} />
                    ),
                    t: "Eco Materials",
                  },
                ].map(({ i, t }) => (
                  <div key={t} className="tbadge">
                    {i}
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ TESTIMONIALS ══ */}
        <section
          className="py-24 px-6 md:px-14"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <Star className="w-4 h-4" />
                Testimonials
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                What Clients{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Say
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map(
                ({ name, location, text, rating, init, color, bg }) => (
                  <div key={name} className="testi-card">
                    <div className="flex gap-0.5 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"}`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                      "{text}"
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm"
                        style={{ background: bg, color }}
                      >
                        {init}
                      </div>
                      <div>
                        <p className="font-black text-gray-900 text-sm">
                          {name}
                        </p>
                        <p className="text-xs text-gray-400 font-medium">
                          {location}
                        </p>
                      </div>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        {/* ══ FAQ ══ */}
        <section className="relative py-24 px-6 md:px-14 bg-white overflow-hidden">
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-30 blob"
            style={{ background: "#EDE9FE" }}
          />
          <div
            className="absolute bottom-0 left-0  w-72 h-72 rounded-full blur-3xl opacity-30 blob bd2"
            style={{ background: "#DDD6FE" }}
          />
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <HeartHandshake className="w-4 h-4" />
                FAQ
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Frequently Asked{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Questions
                </span>
              </h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                Everything you need to know before starting your design journey.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
              ))}
            </div>
            <div
              className="mt-14 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
              style={{
                background: "linear-gradient(135deg,#F5F3FF,#EDE9FE)",
                border: "1.5px solid #DDD6FE",
              }}
            >
              <div>
                <p
                  className="font-black text-gray-900 text-xl mb-1"
                  style={{ fontFamily: "'Playfair Display',serif" }}
                >
                  Still have questions?
                </p>
                <p className="text-gray-500 text-sm">
                  Our design consultants are available 6 days a week.
                </p>
              </div>
              <a
                href="tel:6362886415"
                className="inline-flex items-center gap-2 text-white font-bold px-6 py-3 rounded-xl transition-all hover:scale-105 shadow-lg whitespace-nowrap"
                style={{
                  background: "linear-gradient(135deg,#7C3AED,#6D28D9)",
                }}
              >
                <PhoneCall className="w-4 h-4" />
                Contact Us
              </a>
            </div>
          </div>
        </section>

        {/* ══ CTA ══ */}
        <section
          id="contact"
          className="relative py-28 px-6 text-center overflow-hidden"
          style={{
            background: "linear-gradient(135deg,#7C3AED,#6D28D9,#4C1D95)",
          }}
        >
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl opacity-10 blob" />
          <div
            className="absolute bottom-10 right-10 w-96 h-96 rounded-full blur-3xl opacity-10 blob bd2"
            style={{ background: "#A78BFA" }}
          />
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="flex justify-center mb-4">
              <div className="brand-pill-dark">
                <div className="brand-dot-dark" />
                S2 Urban Gaze Interior
              </div>
            </div>
            <h2
              className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              Ready to Transform Your Space?
            </h2>
            <p className="text-purple-200 mb-10 text-lg">
              Book a free consultation. Our designers will visit your site and
              craft a vision just for you.
            </p>
            <a
              href="tel:6362886415"
              className="group inline-flex items-center gap-3 bg-white font-black text-xl px-10 py-5 rounded-2xl shadow-2xl transition-all hover:scale-110"
              style={{ color: "#7C3AED" }}
            >
              <PhoneCall className="w-6 h-6" />
              Book Free Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="mt-9 flex flex-wrap justify-center gap-8 text-purple-200 text-sm font-semibold">
              {[
                [<Shield className="w-4 h-4" />, "No Obligation"],
                [<CheckCircle className="w-4 h-4" />, "Free 3D Design"],
                [<Star className="w-4 h-4 fill-current" />, "4.9 Rated"],
              ].map(([ic, txt]) => (
                <div key={txt} className="flex items-center gap-2">
                  {ic}
                  <span>{txt}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {lightbox !== null && (
        <Lightbox
          images={portfolioItems}
          activeIndex={lightbox}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </>
  );
}
