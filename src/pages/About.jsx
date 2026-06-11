import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Leaf,
  Target,
  Rocket,
  Award,
  Users,
  Clock,
  Star,
  Shield,
  CheckCircle,
  Sparkles,
  Hammer,
  Palette,
  Eye,
  HeartHandshake,
  PhoneCall,
  ChevronRight,
  ArrowRight,
  Home as HomeIcon,
  Building2,
  Sofa,
  Layers,
  Zap,
  TrendingUp,
  BadgeCheck,
  Mail,
  Phone,
  Quote,
} from "lucide-react";
import rajuImg from "../assets/raju.jpeg";

/* ─────────────── DATA ─────────────── */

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

const missionVision = [
  {
    icon: <Target className="w-7 h-7" />,
    title: "Our Mission",
    desc: "To craft refined, personalised interiors that reflect the unique story of every client — combining thoughtful design with meticulous execution for spaces that inspire daily living.",
    color: "#7C3AED",
    bg: "#EDE9FE",
    light: "#F5F3FF",
    border: "#C4B5FD",
  },
  {
    icon: <Rocket className="w-7 h-7" />,
    title: "Our Vision",
    desc: "To become India's most trusted interior design partner — recognised for innovation, sustainability, and delivering spaces that stand the test of time.",
    color: "#0F766E",
    bg: "#CCFBF1",
    light: "#F0FDFA",
    border: "#5EEAD4",
  },
];

const values = [
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Creativity Without Limits",
    desc: "Every project begins with a blank canvas. We push boundaries to deliver designs that are distinctive, evocative, and deeply personal.",
    color: "#7C3AED",
    bg: "#EDE9FE",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Uncompromising Quality",
    desc: "From materials to finishing, we maintain rigorous quality standards at every stage of execution — no shortcuts, ever.",
    color: "#0F766E",
    bg: "#CCFBF1",
  },
  {
    icon: <HeartHandshake className="w-6 h-6" />,
    title: "Client-First Always",
    desc: "Your vision is our brief. We listen deeply, collaborate closely, and iterate until every corner of your space feels exactly right.",
    color: "#B45309",
    bg: "#FEF3C7",
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Sustainable Design",
    desc: "We prioritise eco-friendly materials and responsible sourcing — creating beautiful spaces that are kind to the planet.",
    color: "#065F46",
    bg: "#D1FAE5",
  },
];

const expertise = [
  {
    icon: <HomeIcon className="w-6 h-6" />,
    title: "Residential Design",
    desc: "Apartments, villas & dream homes",
    color: "#7C3AED",
    bg: "#EDE9FE",
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Commercial Spaces",
    desc: "Offices, showrooms & retail",
    color: "#0F766E",
    bg: "#CCFBF1",
  },
  {
    icon: <Sofa className="w-6 h-6" />,
    title: "Modular Furniture",
    desc: "Kitchens, wardrobes & storage",
    color: "#BE123C",
    bg: "#FFE4E6",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "False Ceiling & Lighting",
    desc: "Dramatic ceilings & layered light",
    color: "#1E40AF",
    bg: "#DBEAFE",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Interior Styling",
    desc: "Colours, materials & aesthetics",
    color: "#B45309",
    bg: "#FEF3C7",
  },
  {
    icon: <Hammer className="w-6 h-6" />,
    title: "Turnkey Execution",
    desc: "Design to handover, end-to-end",
    color: "#065F46",
    bg: "#D1FAE5",
  },
];

const team = [
  {
    name: "Sanjay Sharma",
    role: "Head of Residential Projects",
    exp: "10 yrs experience",
    init: "SS",
    color: "#0F766E",
    bg: "#CCFBF1",
  },
  {
    name: "Reena Verma",
    role: "Commercial Design Lead",
    exp: "9 yrs experience",
    init: "RV",
    color: "#B45309",
    bg: "#FEF3C7",
  },
  {
    name: "Arjun Mehta",
    role: "3D Visualisation Expert",
    exp: "8 yrs experience",
    init: "AM",
    color: "#BE123C",
    bg: "#FFE4E6",
  },
];

const badges = [
  {
    icon: <Award className="w-4 h-4" style={{ color: "#7C3AED" }} />,
    t: "Award-Winning Studio",
  },
  {
    icon: <Shield className="w-4 h-4" style={{ color: "#7C3AED" }} />,
    t: "Quality Guarantee",
  },
  {
    icon: <Users className="w-4 h-4" style={{ color: "#7C3AED" }} />,
    t: "Expert Team",
  },
  {
    icon: <Leaf className="w-4 h-4" style={{ color: "#7C3AED" }} />,
    t: "Eco Materials",
  },
  {
    icon: <BadgeCheck className="w-4 h-4" style={{ color: "#7C3AED" }} />,
    t: "12+ Years Experience",
  },
  {
    icon: <Eye className="w-4 h-4" style={{ color: "#7C3AED" }} />,
    t: "3D Design Included",
  },
];

/* ─────────────── HOOK ─────────────── */
function useVisible(threshold = 0.12) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ─────────────── ABOUT ─────────────── */
export default function About() {
  const navigate = useNavigate();
  const [mvRef, mvVis] = useVisible();
  const [valRef, valVis] = useVisible();
  const [expRef, expVis] = useVisible();
  const [teamRef, teamVis] = useVisible();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
        .blob { animation:blob 10s infinite ease-in-out; }
        .bd2  { animation-delay:3s; }
        .bd4  { animation-delay:6s; }

        @keyframes fadeUp   { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideLeft  { from{opacity:0;transform:translateX(-36px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideRight { from{opacity:0;transform:translateX(36px)}  to{opacity:1;transform:translateX(0)} }
        @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }

        .fu  { animation:fadeUp .8s ease both; }
        .fu2 { animation:fadeUp .8s .15s ease both; }
        .fu3 { animation:fadeUp .8s .3s  ease both; }
        .fu4 { animation:fadeUp .8s .45s ease both; }
        .sl  { animation:slideLeft  .8s ease both; }
        .sr  { animation:slideRight .8s ease both; }
        .float-anim { animation:float 4s ease-in-out infinite; }

        .vis-fu  { animation:fadeUp    .7s ease both; }
        .vis-fu0 { animation:fadeUp    .7s .0s ease both; }
        .vis-fu1 { animation:fadeUp    .7s .1s ease both; }
        .vis-fu2 { animation:fadeUp    .7s .2s ease both; }
        .vis-fu3 { animation:fadeUp    .7s .3s ease both; }
        .vis-fu4 { animation:fadeUp    .7s .4s ease both; }
        .vis-fu5 { animation:fadeUp    .7s .5s ease both; }
        .vis-sl  { animation:slideLeft  .7s ease both; }
        .vis-sr  { animation:slideRight .7s ease both; }

        .brand-pill { display:inline-flex;align-items:center;gap:7px;background:#F5F3FF;color:#6D28D9;border:1.5px solid #DDD6FE;border-radius:9999px;padding:6px 16px;font-size:.73rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase; }
        .brand-dot  { width:7px;height:7px;border-radius:50%;background:#7C3AED; }
        .brand-pill-dark { display:inline-flex;align-items:center;gap:7px;background:rgba(255,255,255,.12);backdrop-filter:blur(8px);border:1.5px solid rgba(255,255,255,.3);border-radius:9999px;padding:6px 16px;font-size:.73rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#fff; }
        .brand-dot-dark  { width:7px;height:7px;border-radius:50%;background:#C4B5FD;box-shadow:0 0 6px #A78BFA; }
        .sec-label { display:inline-flex;align-items:center;gap:6px;background:#F5F3FF;color:#6D28D9;border:1.5px solid #DDD6FE;border-radius:9999px;padding:6px 16px;font-size:.73rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:1.2rem; }

        .stat-card  { background:rgba(255,255,255,.13);backdrop-filter:blur(14px);border-radius:22px;padding:28px;text-align:center;border:1.5px solid rgba(255,255,255,.25);transition:background .3s,transform .3s; }
        .stat-card:hover { background:rgba(255,255,255,.22);transform:translateY(-6px); }

        .info-card  { background:#fff;border-radius:22px;padding:30px;border-top:4px solid;border-left:1.5px solid #F1F5F9;border-right:1.5px solid #F1F5F9;border-bottom:1.5px solid #F1F5F9;box-shadow:0 2px 14px rgba(0,0,0,.05);transition:transform .35s,box-shadow .35s; }
        .info-card:hover { transform:translateY(-10px);box-shadow:0 24px 56px rgba(124,58,237,.1); }
        .info-icon  { width:60px;height:60px;border-radius:16px;display:flex;align-items:center;justify-content:center;margin-bottom:18px;transition:transform .3s; }
        .info-card:hover .info-icon { transform:scale(1.1) rotate(5deg); }

        .val-card   { background:#fff;border-radius:20px;padding:26px;border:1.5px solid #F1F5F9;box-shadow:0 2px 12px rgba(0,0,0,.04);display:flex;align-items:flex-start;gap:16px;transition:transform .3s,box-shadow .3s,border-color .3s; }
        .val-card:hover { transform:translateY(-8px);box-shadow:0 20px 48px rgba(124,58,237,.1);border-color:#C4B5FD; }

        .exp-card   { background:#fff;border-radius:20px;padding:22px 20px;border:1.5px solid #F1F5F9;box-shadow:0 2px 10px rgba(0,0,0,.04);display:flex;align-items:center;gap:14px;transition:transform .3s,box-shadow .3s,border-color .3s; }
        .exp-card:hover { transform:translateY(-6px);box-shadow:0 16px 40px rgba(124,58,237,.1);border-color:#C4B5FD; }

        .team-card  { background:#fff;border-radius:22px;padding:28px;border:1.5px solid #F1F5F9;box-shadow:0 2px 14px rgba(0,0,0,.05);text-align:center;transition:transform .35s,box-shadow .35s; }
        .team-card:hover { transform:translateY(-8px);box-shadow:0 20px 50px rgba(124,58,237,.1); }

        /* ── Owner card ── */
        .owner-card {
          background:#fff;
          border-radius:28px;
          border:2px solid #DDD6FE;
          box-shadow:0 24px 64px rgba(124,58,237,.13);
          overflow:hidden;
          transition:transform .35s, box-shadow .35s;
        }
        .owner-card:hover { transform:translateY(-8px); box-shadow:0 36px 80px rgba(124,58,237,.18); }
        .owner-avatar {
          width:200px; height:200px; border-radius:50%;
          background:linear-gradient(135deg,#7C3AED,#5B21B6);
          color:#fff; display:flex; align-items:center; justify-content:center;
          font-size:2.4rem; font-weight:900;
          border:5px solid #fff;
          box-shadow:0 8px 28px rgba(124,58,237,.28);
          margin: 0 auto;
          flex-shrink:0;
        }
        .owner-contact-btn {
          display:inline-flex; align-items:center; gap:8px;
          border-radius:12px; padding:10px 18px;
          font-size:.85rem; font-weight:700;
          transition:transform .2s, box-shadow .2s;
          text-decoration:none;
        }
        .owner-contact-btn:hover { transform:translateY(-3px); box-shadow:0 8px 20px rgba(0,0,0,.12); }

        .tbadge { display:inline-flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #DDD6FE;border-radius:9999px;padding:8px 18px;font-size:.82rem;font-weight:700;color:#374151;box-shadow:0 2px 8px rgba(0,0,0,.04);transition:all .22s; }
        .tbadge:hover { border-color:#A78BFA;box-shadow:0 4px 14px rgba(124,58,237,.14); }

        .tl-step { display:flex;gap:20px;align-items:flex-start; }
        .tl-dot  { flex-shrink:0;width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#7C3AED,#5B21B6);color:#fff;display:flex;align-items:center;justify-content:center;font-size:1rem;font-weight:900;box-shadow:0 8px 20px rgba(124,58,237,.3); }
        .tl-line { flex-shrink:0;width:2px;background:linear-gradient(to bottom,#DDD6FE,transparent);margin:0 23px;height:40px; }

        .quote-mark { font-size:5rem;line-height:.8;color:#DDD6FE;font-family:'Playfair Display',serif;font-weight:900;leading-none; }
      `}</style>

      <div className="text-gray-800">
        {/* ══ HERO ══ */}
        <section
          className="relative overflow-hidden"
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
            className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full blur-3xl opacity-10 blob bd4"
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
                <Palette className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1
              className="text-5xl md:text-6xl font-black text-white leading-tight mb-5 fu2"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              Designing{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(to right,#E9D5FF,#C4B5FD)",
                }}
              >
                Beautiful
              </span>{" "}
              Spaces
            </h1>
            <p className="text-purple-200 text-lg leading-relaxed max-w-2xl mx-auto mb-10 fu3">
              S2 Urban Gaze is a premium interior design and execution studio
              with over a decade of crafting spaces that resonate with
              personality, purpose, and timeless elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fu4">
              <a
                href="#story"
                className="group inline-flex items-center gap-2 bg-white font-black px-8 py-4 rounded-2xl shadow-xl transition-all hover:scale-105"
                style={{ color: "#7C3AED" }}
              >
                <Eye className="w-5 h-5" />
                Our Story
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <button
                onClick={() => navigate("/contact")}
                className="inline-flex items-center gap-2 border-2 font-bold px-8 py-4 rounded-2xl transition-all text-white"
                style={{ borderColor: "rgba(255,255,255,.6)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <PhoneCall className="w-4 h-4" />
                Free Consultation
              </button>
            </div>
          </div>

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

        {/* ══ OUR STORY ══ */}
        <section
          id="story"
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
            {/* image */}
            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <div
                  className="absolute -inset-4 rounded-[32px] opacity-20 blur-xl"
                  style={{
                    background: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                />
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85"
                  alt="S2 Urban Gaze Design Studio"
                  style={{
                    width: "100%",
                    maxWidth: 460,
                    height: 360,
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
                      <Award className="w-5 h-5" style={{ color: "#7C3AED" }} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold">
                        Founded
                      </p>
                      <p className="text-sm font-black text-gray-900">
                        Est. 2013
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

            {/* text */}
            <div className="md:w-1/2">
              <div className="sec-label">
                <Leaf className="w-4 h-4" />
                Our Story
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
                S2 Urban Gaze Interior was founded in 2013 with a single
                conviction — that every space deserves to be beautiful,
                functional, and deeply personal. Over 12 years and 500+ projects
                later, that conviction has only grown stronger.
              </p>
              <p className="text-gray-400 leading-relaxed mb-9">
                From elegant 2BHK apartments in bustling metros to grand villas
                and high-impact commercial spaces, our studio blends artistry
                with precision — delivering interiors that are as enduring as
                they are exquisite.
              </p>
              <div className="flex flex-wrap gap-3">
                {badges.map(({ icon, t }) => (
                  <div key={t} className="tbadge">
                    {icon}
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ OWNER SECTION ══ */}
        <section
          className="py-24 px-6 md:px-14"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <Sparkles className="w-4 h-4" />
                Meet the Founder
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                The Vision Behind{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  S2 Urban Gaze
                </span>
              </h2>
            </div>

            <div className="owner-card">
              {/* Top accent bar */}
              <div
                style={{
                  height: 6,
                  background: "linear-gradient(90deg,#7C3AED,#5B21B6,#A78BFA)",
                }}
              />

              <div className="flex flex-col md:flex-row gap-0">
                {/* Left — avatar + contact */}
                <div
                  className="flex flex-col items-center justify-center gap-6 p-10 md:p-12"
                  style={{
                    background: "linear-gradient(135deg,#F5F3FF,#EDE9FE)",
                    minWidth: 260,
                    borderRight: "1.5px solid #EDE9FE",
                  }}
                >
                  <div
                    className="owner-avatar"
                    style={{ padding: 0, overflow: "hidden" }}
                  >
                    <img
                      src={rajuImg}
                      alt="Raju Rana"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "50%",
                      }}
                    />
                  </div>
                  <div className="text-center">
                    <h3
                      className="text-2xl font-black text-gray-900 mb-1"
                      style={{ fontFamily: "'Playfair Display',serif" }}
                    >
                      Raju Rana
                    </h3>
                    <p
                      className="text-sm font-bold"
                      style={{ color: "#7C3AED" }}
                    >
                      Founder & Principal Designer
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-bold text-gray-500">
                        14 Years Experience
                      </span>
                    </div>
                  </div>

                  {/* Contact buttons */}
                  <div className="flex flex-col gap-3 w-full">
                    <a
                      href="tel:6362886415"
                      className="owner-contact-btn"
                      style={{
                        background: "linear-gradient(135deg,#7C3AED,#6D28D9)",
                        color: "#fff",
                      }}
                    >
                      <Phone className="w-4 h-4" />
                      <span>+91 6362886415</span>
                    </a>
                    <a
                      href="mailto:rajurana230@gmail.com"
                      className="owner-contact-btn"
                      style={{
                        background: "#fff",
                        color: "#7C3AED",
                        border: "1.5px solid #DDD6FE",
                      }}
                    >
                      <Mail className="w-4 h-4" />
                      <span>rajurana230@gmail.com</span>
                    </a>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap justify-center gap-2">
                    {[
                      "Residential Expert",
                      "Commercial Design",
                      "Turnkey Projects",
                    ].map((b) => (
                      <span
                        key={b}
                        className="text-xs font-bold px-3 py-1 rounded-full"
                        style={{ background: "#EDE9FE", color: "#7C3AED" }}
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right — quote + story */}
                <div className="flex-1 p-10 md:p-12 flex flex-col justify-center">
                  <div className="quote-mark">"</div>
                  <blockquote
                    className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed mb-6 -mt-4"
                    style={{ fontFamily: "'Playfair Display',serif" }}
                  >
                    Every space has a soul. My job is to find it, nurture it,
                    and bring it to life — one design at a time.
                  </blockquote>
                  <p className="text-gray-500 leading-relaxed mb-6">
                    Raju Rana founded S2 Urban Gaze Interior in 2013 with a
                    passion for transforming ordinary spaces into extraordinary
                    living experiences. With 14 years of hands-on expertise
                    across residential and commercial projects, Raju leads every
                    project with a personal touch — from the initial site visit
                    to the final handover.
                  </p>
                  <p className="text-gray-400 leading-relaxed mb-8">
                    His philosophy is simple: great design is not just about
                    aesthetics — it's about creating spaces that work
                    beautifully, feel deeply personal, and stand the test of
                    time. Under his leadership, S2 Urban Gaze has completed 500+
                    projects and earned a 4.9★ rating across 1200+ happy
                    clients.
                  </p>

                  {/* Achievement pills */}
                  <div className="flex flex-wrap gap-3">
                    {[
                      {
                        icon: <Award className="w-4 h-4" />,
                        label: "500+ Projects",
                      },
                      {
                        icon: <Users className="w-4 h-4" />,
                        label: "1200+ Clients",
                      },
                      {
                        icon: <Star className="w-4 h-4" />,
                        label: "4.9★ Rating",
                      },
                      {
                        icon: <Clock className="w-4 h-4" />,
                        label: "14 Yrs Exp",
                      },
                    ].map(({ icon, label }) => (
                      <div
                        key={label}
                        className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm"
                        style={{ background: "#EDE9FE", color: "#6D28D9" }}
                      >
                        {icon}
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ MISSION & VISION ══ */}
        <section ref={mvRef} className="py-24 px-6 md:px-14 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <Target className="w-4 h-4" />
                Purpose
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Our Mission &{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Vision
                </span>
              </h2>
              <p className="text-xl text-gray-500">
                What drives us every single day.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {missionVision.map((item, i) => (
                <div
                  key={item.title}
                  className={`info-card ${mvVis ? (i === 0 ? "vis-sl" : "vis-sr") : "opacity-0"}`}
                  style={{ borderTopColor: item.color }}
                >
                  <div
                    className="info-icon"
                    style={{ background: item.bg, color: item.color }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    className="text-xl font-black mb-3"
                    style={{ color: item.color }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ OUR VALUES ══ */}
        <section
          ref={valRef}
          className="relative py-24 px-6 md:px-14 overflow-hidden"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-25 blob"
            style={{ background: "#EDE9FE" }}
          />
          <div
            className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-25 blob bd2"
            style={{ background: "#DDD6FE" }}
          />
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <Sparkles className="w-4 h-4" />
                Our Values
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
                  Stand For
                </span>
              </h2>
              <p className="text-xl text-gray-500">
                The principles that shape every design decision.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className={`val-card ${valVis ? `vis-fu${i}` : "opacity-0"}`}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      flexShrink: 0,
                      background: v.bg,
                      color: v.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 text-lg mb-1">
                      {v.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ EXPERTISE ══ */}
        <section ref={expRef} className="py-24 px-6 md:px-14 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <Palette className="w-4 h-4" />
                Expertise
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Our Areas of{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Specialisation
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {expertise.map((e, i) => (
                <div
                  key={e.title}
                  className={`exp-card ${expVis ? `vis-fu${Math.min(i, 5)}` : "opacity-0"}`}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      flexShrink: 0,
                      background: e.bg,
                      color: e.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {e.icon}
                  </div>
                  <div>
                    <p className="font-black text-gray-900 text-sm mb-0.5">
                      {e.title}
                    </p>
                    <p className="text-xs text-gray-400 font-medium">
                      {e.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ JOURNEY TIMELINE ══ */}
        <section
          className="relative py-24 px-6 md:px-14 overflow-hidden"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div
            className="absolute top-16 right-10 w-72 h-72 rounded-full blur-3xl opacity-15 blob"
            style={{ background: "#EDE9FE" }}
          />
          <div className="max-w-3xl mx-auto relative z-10">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <TrendingUp className="w-4 h-4" />
                Our Journey
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                12 Years of{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Excellence
                </span>
              </h2>
            </div>
            <div className="flex flex-col gap-6">
              {[
                {
                  year: "2013",
                  title: "Studio Founded",
                  desc: "S2 Urban Gaze opens its first design studio with a team of 4 passionate designers.",
                },
                {
                  year: "2016",
                  title: "100 Projects Milestone",
                  desc: "Completed 100+ residential projects across Delhi NCR, building a loyal client base.",
                },
                {
                  year: "2019",
                  title: "Commercial Expansion",
                  desc: "Launched our commercial design vertical — offices, showrooms, and retail fit-outs.",
                },
                {
                  year: "2021",
                  title: "Pan-India Reach",
                  desc: "Expanded operations to Mumbai, Bangalore, Hyderabad and other major metro cities.",
                },
                {
                  year: "2025",
                  title: "500+ Projects & Counting",
                  desc: "Over 1200 happy clients, 4.9★ rating, and India's most loved design studio.",
                },
              ].map((step, i, arr) => (
                <div key={step.year}>
                  <div className="tl-step">
                    <div className="tl-dot">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="text-xs font-black px-3 py-1 rounded-full"
                          style={{ background: "#EDE9FE", color: "#7C3AED" }}
                        >
                          {step.year}
                        </span>
                        <h3 className="font-black text-gray-900 text-base">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                  {i < arr.length - 1 && <div className="tl-line" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ TEAM ══ */}
        <section ref={teamRef} className="py-24 px-6 md:px-14 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <div className="sec-label justify-center">
                <Users className="w-4 h-4" />
                Meet the Team
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                The Creative{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Minds
                </span>
              </h2>
              <p className="text-xl text-gray-500 max-w-lg mx-auto">
                A passionate team of designers, visualisers, and project
                managers united by one goal.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {team.map((member, i) => (
                <div
                  key={member.name}
                  className={`team-card ${teamVis ? `vis-fu${i}` : "opacity-0"}`}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: "50%",
                      margin: "0 auto 16px",
                      background: member.bg,
                      color: member.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.3rem",
                      fontWeight: 900,
                    }}
                  >
                    {member.init}
                  </div>
                  <h3 className="font-black text-gray-900 text-base mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">{member.role}</p>
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full"
                    style={{ background: member.bg, color: member.color }}
                  >
                    {member.exp}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ WHY US ══ */}
        <section
          className="relative py-24 px-6 md:px-14 overflow-hidden"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "radial-gradient(#7C3AED 1px,transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <div className="sec-label">
                <CheckCircle className="w-4 h-4" />
                Why Choose Us
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-6"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                The S2 Urban{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Advantage
                </span>
              </h2>
              <div className="flex flex-col gap-5">
                {[
                  {
                    icon: <Eye className="w-5 h-5" />,
                    color: "#7C3AED",
                    bg: "#EDE9FE",
                    title: "3D Visualisation First",
                    desc: "See your space before we break ground. Unlimited revisions until you're in love with the design.",
                  },
                  {
                    icon: <Hammer className="w-5 h-5" />,
                    color: "#0F766E",
                    bg: "#CCFBF1",
                    title: "Turnkey Execution",
                    desc: "One point of contact from concept to handover. No coordination headaches, no surprises.",
                  },
                  {
                    icon: <Shield className="w-5 h-5" />,
                    color: "#B45309",
                    bg: "#FEF3C7",
                    title: "Quality Guarantee",
                    desc: "Every material, every finish, every joint is inspected. We stand behind our work, always.",
                  },
                  {
                    icon: <Clock className="w-5 h-5" />,
                    color: "#1E40AF",
                    bg: "#DBEAFE",
                    title: "On-Time Delivery",
                    desc: "We respect your timeline. 45-day handover for standard projects — committed and delivered.",
                  },
                ].map(({ icon, color, bg, title, desc }) => (
                  <div key={title} className="flex gap-4 items-start">
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        flexShrink: 0,
                        background: bg,
                        color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {icon}
                    </div>
                    <div>
                      <h4 className="font-black text-gray-900 mb-1">{title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
                  alt="Interior Design Process"
                  style={{
                    width: "100%",
                    maxWidth: 440,
                    height: 420,
                    objectFit: "cover",
                    borderRadius: 28,
                    boxShadow: "0 20px 56px rgba(124,58,237,.18)",
                    border: "3px solid #DDD6FE",
                  }}
                />
              </div>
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
              Let's Build Your Dream Space
            </h2>
            <p className="text-purple-200 mb-10 text-lg">
              Book a free consultation. Our designers will visit your site and
              craft a vision just for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/contact")}
                className="group inline-flex items-center gap-3 bg-white font-black text-xl px-10 py-5 rounded-2xl shadow-2xl transition-all hover:scale-110"
                style={{ color: "#7C3AED" }}
              >
                <PhoneCall className="w-6 h-6" />
                Book Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate("/")}
                className="inline-flex items-center gap-2 border-2 font-bold px-8 py-4 rounded-2xl transition-all text-white"
                style={{ borderColor: "rgba(255,255,255,.6)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <Eye className="w-4 h-4" />
                View Portfolio
              </button>
            </div>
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
