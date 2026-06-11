import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import {
  Mail,
  Clock,
  ThumbsUp,
  Globe,
  Shield,
  MessageCircle,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Zap,
  HelpCircle,
  PhoneCall,
  Star,
  Award,
  Users,
  Sparkles,
  Leaf,
  Eye,
  ArrowRight,
  HeartHandshake,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

/* ─────────────── DATA ─────────────── */

const contactInfo = [
  {
    icon: <Phone className="w-7 h-7" />,
    title: "Call Us",
    detail: "+91 6362886415",
    subDetail: "Mon – Sat, 9 AM – 7 PM",
    color: "#7C3AED",
    bg: "#EDE9FE",
    light: "#F5F3FF",
    link: "tel:+916362886415",
  },
  {
    icon: <Mail className="w-7 h-7" />,
    title: "Email Us",
    detail: "rajurana230@gmail.com",
    subDetail: "We reply within 24 hours",
    color: "#0F766E",
    bg: "#CCFBF1",
    light: "#F0FDFA",
    link: "mailto:rajurana230@gmail.com",
  },
  {
    icon: <MapPin className="w-7 h-7" />,
    title: "Visit Studio",
    detail: "Bengaluru, India",
    subDetail: "By appointment only",
    color: "#B45309",
    bg: "#FEF3C7",
    light: "#FFFBEB",
    link: "https://maps.google.com/?q=Bengaluru,India",
  },
];

const quickFacts = [
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Response Time",
    desc: "Within 24 hours",
    color: "#7C3AED",
    bg: "#EDE9FE",
  },
  {
    icon: <ThumbsUp className="w-5 h-5" />,
    title: "Satisfaction Rate",
    desc: "4.9★ client satisfaction",
    color: "#0F766E",
    bg: "#CCFBF1",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: "Consultation",
    desc: "Free site visit included",
    color: "#B45309",
    bg: "#FEF3C7",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Privacy",
    desc: "Your data is safe with us",
    color: "#1E40AF",
    bg: "#DBEAFE",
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

const faqs = [
  {
    q: "How quickly will you respond to my enquiry?",
    a: "We typically respond within 24 hours on working days. For urgent requests, calling us directly is the fastest option.",
  },
  {
    q: "Is the initial consultation really free?",
    a: "Absolutely. Our first site visit and design consultation is completely free with no obligation whatsoever.",
  },
  {
    q: "Do you serve cities outside Delhi?",
    a: "Yes — we operate across Mumbai, Bangalore, Hyderabad, and other major metros. Contact us with your location to confirm.",
  },
  {
    q: "How soon can my project start after consultation?",
    a: "After a free consultation and design approval, most projects begin within 7–10 working days.",
  },
  {
    q: "Can I see 3D designs before giving the go-ahead?",
    a: "Yes — every project includes detailed 3D visualisations with unlimited revisions before any execution begins.",
  },
  {
    q: "What is the typical project timeline?",
    a: "A standard 2BHK takes 45–60 days. Larger homes or commercial spaces are scoped individually during consultation.",
  },
];

const socialLinks = [
  {
    icon: <FaInstagram />,
    name: "Instagram",
    color: "#E1306C",
    link: "https://instagram.com",
  },
  {
    icon: <FaFacebook />,
    name: "Facebook",
    color: "#1877F2",
    link: "https://facebook.com",
  },
  {
    icon: <FaWhatsapp />,
    name: "WhatsApp",
    color: "#25D366",
    link: "https://wa.me/919876543210",
  },
];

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
            <ChevronUp className="w-5 h-5" style={{ color: "#7C3AED" }} />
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

/* ─────────────── CONTACT ─────────────── */
export default function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [focused, setFocused] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [visible, setVisible] = useState({});
  const refs = useRef({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const observers = [];
    Object.entries(refs.current).forEach(([key, el]) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) setVisible((v) => ({ ...v, [key]: true }));
        },
        { threshold: 0.12 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const ref = (key) => (el) => {
    refs.current[key] = el;
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 3500);
  };

  const inputStyle = (field) => ({
    width: "100%",
    padding: "12px 16px",
    border: `2px solid ${focused === field ? "#7C3AED" : "#E5E7EB"}`,
    borderRadius: 12,
    outline: "none",
    fontSize: "0.875rem",
    fontWeight: 600,
    fontFamily: "'DM Sans',sans-serif",
    background: focused === field ? "#F5F3FF" : "#fff",
    transition: "all .2s",
    boxShadow: focused === field ? "0 0 0 3px rgba(124,58,237,.08)" : "none",
    color: "#111827",
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');
        *,*::before,*::after { box-sizing:border-box; }
        body { margin:0; padding:0; background:#FAFAF8; font-family:'DM Sans',sans-serif; }

        @keyframes blob {
          0%,100%{ transform:translate(0,0) scale(1); }
          33%    { transform:translate(20px,-30px) scale(1.06); }
          66%    { transform:translate(-12px,12px) scale(0.95); }
        }
        .blob  { animation:blob 10s infinite ease-in-out; }
        .bd2   { animation-delay:3s; }
        .bd4   { animation-delay:6s; }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes slideLeft {
          from { opacity:0; transform:translateX(-36px); }
          to   { opacity:1; transform:translateX(0); }
        }
        @keyframes slideRight {
          from { opacity:0; transform:translateX(36px); }
          to   { opacity:1; transform:translateX(0); }
        }
        @keyframes float {
          0%,100% { transform:translateY(0); }
          50%     { transform:translateY(-14px); }
        }
        @keyframes successPop {
          0%  { transform:scale(.7); opacity:0; }
          60% { transform:scale(1.08); }
          100%{ transform:scale(1);   opacity:1; }
        }
        .fu  { animation:fadeUp     .8s ease both; }
        .fu2 { animation:fadeUp     .8s .15s ease both; }
        .fu3 { animation:fadeUp     .8s .3s  ease both; }
        .fu4 { animation:fadeUp     .8s .45s ease both; }
        .float-anim    { animation:float       4s ease-in-out infinite; }
        .success-pop   { animation:successPop .5s ease-out forwards; }

        .vis-fu  { animation:fadeUp    .7s ease both; }
        .vis-fu1 { animation:fadeUp    .7s .1s ease both; }
        .vis-fu2 { animation:fadeUp    .7s .2s ease both; }
        .vis-fu3 { animation:fadeUp    .7s .3s ease both; }
        .vis-fu4 { animation:fadeUp    .7s .4s ease both; }
        .vis-fu5 { animation:fadeUp    .7s .5s ease both; }
        .vis-sl  { animation:slideLeft .7s ease both; }
        .vis-sr  { animation:slideRight .7s ease both; }

        /* ── brand pill ── */
        .brand-pill {
          display:inline-flex; align-items:center; gap:7px;
          background:#F5F3FF; color:#6D28D9;
          border:1.5px solid #DDD6FE; border-radius:9999px;
          padding:6px 16px; font-size:.73rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase;
        }
        .brand-dot { width:7px; height:7px; border-radius:50%; background:#7C3AED; }

        .brand-pill-dark {
          display:inline-flex; align-items:center; gap:7px;
          background:rgba(255,255,255,.12); backdrop-filter:blur(8px);
          border:1.5px solid rgba(255,255,255,.3); border-radius:9999px;
          padding:6px 16px; font-size:.73rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#fff;
        }
        .brand-dot-dark { width:7px; height:7px; border-radius:50%; background:#C4B5FD; box-shadow:0 0 6px #A78BFA; }

        /* ── section label ── */
        .sec-label {
          display:inline-flex; align-items:center; gap:6px;
          background:#F5F3FF; color:#6D28D9;
          border:1.5px solid #DDD6FE; border-radius:9999px;
          padding:6px 16px; font-size:.73rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase;
          margin-bottom:1.2rem;
        }

        /* ── stat card ── */
        .stat-card {
          background:rgba(255,255,255,.13); backdrop-filter:blur(14px);
          border-radius:22px; padding:28px; text-align:center;
          border:1.5px solid rgba(255,255,255,.25);
          transition:background .3s, transform .3s;
        }
        .stat-card:hover { background:rgba(255,255,255,.22); transform:translateY(-6px); }

        /* ── contact info card ── */
        .cinfo-card {
          background:#fff; border-radius:22px; padding:28px 24px;
          border:1.5px solid #F1F5F9; border-top:4px solid;
          box-shadow:0 2px 14px rgba(0,0,0,.05); text-align:center;
          transition:transform .35s, box-shadow .35s, border-color .35s;
          text-decoration:none; display:block;
        }
        .cinfo-card:hover { transform:translateY(-10px); box-shadow:0 24px 56px rgba(124,58,237,.12); border-bottom-color:#C4B5FD; border-left-color:#C4B5FD; border-right-color:#C4B5FD; }
        .cinfo-icon {
          width:60px; height:60px; border-radius:16px;
          display:flex; align-items:center; justify-content:center;
          margin:0 auto 16px; transition:transform .3s;
        }
        .cinfo-card:hover .cinfo-icon { transform:scale(1.1) rotate(5deg); }

        /* ── form card ── */
        .form-card {
          background:#fff; border-radius:24px;
          border:1.5px solid #F1F5F9; border-top:4px solid #7C3AED;
          box-shadow:0 6px 28px rgba(0,0,0,.07);
          padding:36px 32px;
        }

        /* ── side card ── */
        .side-card {
          background:#fff; border-radius:20px;
          border:1.5px solid #F1F5F9; border-top:4px solid #7C3AED;
          box-shadow:0 4px 20px rgba(0,0,0,.05);
          padding:26px 24px;
        }

        /* ── FAQ ── */
        .faq-item {
          background:#fff; border:1.5px solid #F1F5F9;
          border-radius:18px; overflow:hidden; cursor:pointer;
          transition:border-color .3s, box-shadow .3s; user-select:none;
        }
        .faq-item:hover, .faq-open { border-color:#C4B5FD; box-shadow:0 8px 28px rgba(124,58,237,.1); }
        .faq-header { display:flex; align-items:center; gap:14px; padding:20px 22px; }
        .faq-num {
          min-width:36px; height:36px; flex-shrink:0;
          background:linear-gradient(135deg,#7C3AED,#6D28D9);
          color:#fff; border-radius:10px;
          display:flex; align-items:center; justify-content:center;
          font-size:.78rem; font-weight:900; letter-spacing:.04em;
        }
        .faq-q { flex:1; font-weight:700; font-size:.95rem; color:#111827; line-height:1.4; }
        .faq-chevron { flex-shrink:0; }
        .faq-body { max-height:0; overflow:hidden; padding:0 22px; transition:max-height .4s cubic-bezier(.4,0,.2,1), padding .3s; }
        .faq-open-body { max-height:160px; padding:0 22px 20px; }
        .faq-ans { font-size:.9rem; color:#6B7280; line-height:1.75; margin:0; border-left:3px solid #DDD6FE; padding-left:16px; }

        /* ── social btn ── */
        .social-btn {
          width:48px; height:48px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          font-size:1.3rem; color:#fff; text-decoration:none;
          transition:transform .25s, box-shadow .25s;
        }
        .social-btn:hover { transform:translateY(-5px) scale(1.12); box-shadow:0 10px 24px rgba(0,0,0,.22); }

        /* ── submit btn ── */
        .submit-btn {
          width:100%;
          background:linear-gradient(135deg,#7C3AED,#6D28D9);
          color:#fff; font-weight:800; font-size:1rem;
          border:none; border-radius:14px; padding:14px;
          cursor:pointer; display:inline-flex; align-items:center;
          justify-content:center; gap:8px;
          transition:all .25s; box-shadow:0 4px 16px rgba(124,58,237,.35);
          font-family:'DM Sans',sans-serif;
        }
        .submit-btn:hover { box-shadow:0 8px 28px rgba(124,58,237,.45); transform:translateY(-2px); }
        .submit-btn:disabled { opacity:.6; cursor:not-allowed; transform:none; }

        /* ── success banner ── */
        .success-banner {
          background:linear-gradient(135deg,#22c55e,#16a34a);
          color:#fff; border-radius:14px; padding:14px 18px;
          display:flex; align-items:center; gap:10px;
          font-weight:700; font-size:.9rem; margin-bottom:20px;
        }

        /* ── tbadge ── */
        .tbadge {
          display:inline-flex; align-items:center; gap:8px;
          background:#fff; border:1.5px solid #DDD6FE; border-radius:9999px;
          padding:8px 18px; font-size:.82rem; font-weight:700; color:#374151;
          box-shadow:0 2px 8px rgba(0,0,0,.04); transition:all .22s;
        }
        .tbadge:hover { border-color:#A78BFA; box-shadow:0 4px 14px rgba(124,58,237,.14); }
      `}</style>

      <div className="text-gray-800">
        {/* ══ HERO ══ */}
        <section
          className="relative overflow-hidden text-white"
          style={{
            background: "linear-gradient(135deg,#7C3AED,#6D28D9,#4C1D95)",
            paddingTop: 96,
            paddingBottom: 112,
          }}
        >
          <div className="absolute top-10 left-10 w-80 h-80 bg-white rounded-full blur-3xl opacity-10 blob" />
          <div
            className="absolute bottom-10 right-10 w-96 h-96 rounded-full blur-3xl opacity-10 blob bd2"
            style={{ background: "#A78BFA" }}
          />
          <div
            className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full blur-3xl opacity-10 blob bd4"
            style={{ background: "#C4B5FD", transform: "translate(-50%,-50%)" }}
          />

          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <div className="flex justify-center mb-6 fu">
              <div className="brand-pill-dark">
                <div className="brand-dot-dark" />
                S2 Urban Gaze Interior
              </div>
            </div>

            <div className="flex justify-center mb-6 fu">
              <div
                className="float-anim"
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 24,
                  background: "rgba(255,255,255,.18)",
                  backdropFilter: "blur(10px)",
                  border: "1.5px solid rgba(255,255,255,.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MessageCircle className="w-10 h-10 text-white" />
              </div>
            </div>

            <h1
              className="text-5xl md:text-6xl font-black text-white leading-tight mb-5 fu2"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              Let's{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(to right,#E9D5FF,#C4B5FD)",
                }}
              >
                Start a Conversation
              </span>
            </h1>

            <p className="text-purple-200 text-lg leading-relaxed max-w-2xl mx-auto mb-10 fu3">
              Have a project in mind? Want to transform your space? We'd love to
              hear from you. Book a free consultation — no obligation, just
              great design conversations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center fu4">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-2 bg-white font-black px-8 py-4 rounded-2xl shadow-xl transition-all hover:scale-105"
                style={{ color: "#7C3AED" }}
              >
                <Send className="w-5 h-5" />
                Send a Message
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 border-2 font-bold px-8 py-4 rounded-2xl transition-all text-white"
                style={{ borderColor: "rgba(255,255,255,.6)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>

            {/* trust badges */}
            <div className="mt-8 flex flex-wrap justify-center gap-6 fu4">
              {[
                [<CheckCircle className="w-4 h-4" />, "Free Consultation"],
                [<Shield className="w-4 h-4" />, "No Obligation"],
                [<Star className="w-4 h-4 fill-current" />, "4.9 Rated Studio"],
              ].map(([ic, txt]) => (
                <div
                  key={txt}
                  className="flex items-center gap-2 text-sm font-semibold text-purple-200"
                >
                  {ic}
                  <span>{txt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* wave */}
          <div style={{ position: "absolute", bottom: -2, left: 0, right: 0 }}>
            <svg
              viewBox="0 0 1440 70"
              className="w-full"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0,35 C480,70 960,0 1440,35 L1440,70 L0,70 Z"
                fill="#FAFAF8"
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

        {/* ══ CONTACT INFO CARDS ══ */}
        <section
          ref={ref("cards")}
          className="py-24 px-6 md:px-14"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <Phone className="w-4 h-4" />
                Reach Us
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Contact{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Information
                </span>
              </h2>
              <p
                className="text-xs font-black uppercase tracking-widest mb-3"
                style={{ color: "#A78BFA", letterSpacing: ".12em" }}
              >
                S2 Urban Gaze Interior
              </p>
              <p className="text-gray-500 text-lg">
                Choose your preferred way to connect with us.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {contactInfo.map((info, i) => (
                <a
                  key={info.title}
                  href={info.link}
                  className={`cinfo-card ${visible.cards ? `vis-fu${i}` : "opacity-0"}`}
                  style={{ borderTopColor: info.color }}
                >
                  <div
                    className="cinfo-icon"
                    style={{ background: info.bg, color: info.color }}
                  >
                    {info.icon}
                  </div>
                  <h3
                    className="text-lg font-black mb-2"
                    style={{ color: info.color }}
                  >
                    {info.title}
                  </h3>
                  <p className="text-gray-800 font-bold text-sm mb-1">
                    {info.detail}
                  </p>
                  <p className="text-gray-400 text-xs font-semibold">
                    {info.subDetail}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ══ FORM + SIDEBAR ══ */}
        <section
          id="contact-form"
          ref={ref("form")}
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

          <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* ── LEFT: Form ── */}
            <div
              className={`lg:col-span-3 ${visible.form ? "vis-sl" : "opacity-0"}`}
            >
              <div className="form-card">
                {/* inner brand strip */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "#F5F3FF",
                    border: "1.5px solid #DDD6FE",
                    borderRadius: 10,
                    padding: "6px 14px",
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#7C3AED",
                    }}
                  />
                  <span
                    style={{
                      fontSize: ".72rem",
                      fontWeight: 900,
                      letterSpacing: ".1em",
                      color: "#6D28D9",
                      textTransform: "uppercase",
                    }}
                  >
                    S2 Urban Gaze Interior
                  </span>
                </div>

                <div className="sec-label">
                  <Send className="w-4 h-4" />
                  Send a Message
                </div>
                <h2
                  className="text-2xl font-black text-gray-900 mb-1"
                  style={{ fontFamily: "'Playfair Display',serif" }}
                >
                  We're Listening
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  Tell us about your space and we'll get back within 24 hours.
                </p>

                {submitted && (
                  <div className="success-banner success-pop">
                    <CheckCircle className="w-6 h-6 flex-shrink-0" />
                    <span>
                      Message sent! We'll be in touch with you shortly.
                    </span>
                  </div>
                )}

                <div
                  style={{ display: "flex", flexDirection: "column", gap: 16 }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 16,
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          color: "#374151",
                          fontWeight: 700,
                          fontSize: ".875rem",
                          marginBottom: 6,
                        }}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                        style={inputStyle("name")}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          display: "block",
                          color: "#374151",
                          fontWeight: 700,
                          fontSize: ".875rem",
                          marginBottom: 6,
                        }}
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => setFocused("phone")}
                        onBlur={() => setFocused(null)}
                        style={inputStyle("phone")}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        color: "#374151",
                        fontWeight: 700,
                        fontSize: ".875rem",
                        marginBottom: 6,
                      }}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      style={inputStyle("email")}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        color: "#374151",
                        fontWeight: 700,
                        fontSize: ".875rem",
                        marginBottom: 6,
                      }}
                    >
                      Project Type
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onFocus={() => setFocused("subject")}
                      onBlur={() => setFocused(null)}
                      style={{ ...inputStyle("subject"), cursor: "pointer" }}
                    >
                      <option value="">Select project type</option>
                      <option>Residential – 2BHK / 3BHK</option>
                      <option>Residential – Villa / Bungalow</option>
                      <option>Commercial – Office</option>
                      <option>Commercial – Showroom / Retail</option>
                      <option>Modular Kitchen / Wardrobe</option>
                      <option>False Ceiling & Lighting</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        color: "#374151",
                        fontWeight: 700,
                        fontSize: ".875rem",
                        marginBottom: 6,
                      }}
                    >
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      rows={5}
                      onChange={handleChange}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      style={{ ...inputStyle("message"), resize: "none" }}
                      placeholder="Tell us about your space, budget, and timeline..."
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={submitted}
                    className="submit-btn"
                  >
                    {submitted ? (
                      <>
                        <CheckCircle className="w-5 h-5" /> Message Sent!
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" /> Send Message
                      </>
                    )}
                  </button>

                  <p
                    style={{
                      fontSize: ".78rem",
                      color: "#9CA3AF",
                      textAlign: "center",
                      fontWeight: 600,
                    }}
                  >
                    🔒 Your information is safe. We never spam or share your
                    data.
                  </p>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Sidebar ── */}
            <div
              className={`lg:col-span-2 flex flex-col gap-6 ${visible.form ? "vis-sr" : "opacity-0"}`}
            >
              {/* Map */}
              <div className="side-card">
                <div className="sec-label">
                  <MapPin className="w-4 h-4" />
                  Studio Location
                </div>
                <div
                  style={{
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "1.5px solid #DDD6FE",
                    marginTop: 8,
                  }}
                >
                  <iframe
                    title="S2 Urban Gaze Studio"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.89!2d77.0688!3d28.5272!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="190"
                    style={{ border: 0, display: "block" }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href="https://maps.google.com/?q=New+Delhi,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginTop: 10,
                    color: "#7C3AED",
                    fontSize: ".875rem",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#5B21B6")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#7C3AED")
                  }
                >
                  <MapPin className="w-4 h-4" />
                  Open in Google Maps →
                </a>
              </div>

              {/* Quick Facts */}
              <div className="side-card">
                <div className="sec-label">
                  <Zap className="w-4 h-4" />
                  Quick Facts
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    marginTop: 8,
                  }}
                >
                  {quickFacts.map(({ icon, title, desc, color, bg }) => (
                    <div
                      key={title}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 12,
                          background: bg,
                          color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {icon}
                      </div>
                      <div>
                        <p
                          style={{
                            fontWeight: 800,
                            color: "#111827",
                            fontSize: ".875rem",
                            margin: 0,
                          }}
                        >
                          {title}
                        </p>
                        <p
                          style={{
                            color: "#6B7280",
                            fontSize: ".78rem",
                            fontWeight: 600,
                            margin: 0,
                          }}
                        >
                          {desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social + CTA */}
              <div className="side-card">
                <div className="sec-label">
                  <Globe className="w-4 h-4" />
                  Follow Us
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    marginTop: 12,
                    marginBottom: 20,
                  }}
                >
                  {socialLinks.map((s) => (
                    <a
                      key={s.name}
                      href={s.link}
                      className="social-btn"
                      style={{ background: s.color }}
                      aria-label={s.name}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
                <button
                  onClick={() => navigate("/contact")}
                  style={{
                    width: "100%",
                    background: "linear-gradient(135deg,#7C3AED,#6D28D9)",
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: ".875rem",
                    border: "none",
                    borderRadius: 12,
                    padding: "12px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    boxShadow: "0 4px 14px rgba(124,58,237,.3)",
                    fontFamily: "'DM Sans',sans-serif",
                    transition: "all .25s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 24px rgba(124,58,237,.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow =
                      "0 4px 14px rgba(124,58,237,.3)";
                  }}
                >
                  <PhoneCall className="w-4 h-4" />
                  Book Free Consultation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ══ FAQ ══ */}
        <section
          ref={ref("faq")}
          className="relative py-24 px-6 md:px-14 overflow-hidden"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-30 blob"
            style={{ background: "#EDE9FE" }}
          />
          <div
            className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-30 blob bd2"
            style={{ background: "#DDD6FE" }}
          />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <HelpCircle className="w-4 h-4" />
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
                Everything you need to know before reaching out to us.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={
                    visible.faq ? `vis-fu${Math.min(i, 5)}` : "opacity-0"
                  }
                >
                  <FAQItem q={faq.q} a={faq.a} index={i} />
                </div>
              ))}
            </div>

            {/* bottom CTA strip */}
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
              <button
                onClick={() => navigate("/contact")}
                className="inline-flex items-center gap-2 text-white font-bold px-6 py-3 rounded-xl transition-all hover:scale-105 shadow-lg whitespace-nowrap"
                style={{
                  background: "linear-gradient(135deg,#7C3AED,#6D28D9)",
                }}
              >
                <PhoneCall className="w-4 h-4" />
                Contact Us
              </button>
            </div>
          </div>
        </section>

        {/* ══ CTA ══ */}
        <section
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
            <button
              onClick={() => navigate("/contact")}
              className="group inline-flex items-center gap-3 bg-white font-black text-xl px-10 py-5 rounded-2xl shadow-2xl transition-all hover:scale-110"
              style={{ color: "#7C3AED" }}
            >
              <PhoneCall className="w-6 h-6" />
              Book Free Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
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
    </>
  );
}
