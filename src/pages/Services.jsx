import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home as HomeIcon,
  Building2,
  Palette,
  Sofa,
  Layers,
  Hammer,
  CheckCircle,
  Zap,
  Clock,
  TrendingUp,
  Award,
  Shield,
  Sparkles,
  Eye,
  Leaf,
  HeartHandshake,
  Star,
  ChevronRight,
  ArrowLeft,
  Users,
  PhoneCall,
} from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const services = [
  {
    icon: HomeIcon,
    title: "Residential Design",
    desc: "From cozy 2BHKs to sprawling villas — we craft personalised living spaces that reflect your personality and lifestyle.",
    tags: ["2BHK / 3BHK", "Villas", "Apartments"],
    tagColors: [
      "bg-violet-100 text-violet-700",
      "bg-purple-100 text-purple-700",
      "bg-indigo-100 text-indigo-700",
    ],
    borderColor: "#7C3AED",
    titleColor: "#6D28D9",
    bg: "#F5F3FF",
    grad: "from-violet-500 to-purple-700",
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    desc: "Offices, showrooms, and retail environments designed to elevate your brand identity and boost team productivity.",
    tags: ["Offices", "Showrooms", "Retail"],
    tagColors: [
      "bg-teal-100 text-teal-700",
      "bg-emerald-100 text-emerald-700",
      "bg-green-100 text-green-700",
    ],
    borderColor: "#0F766E",
    titleColor: "#0F766E",
    bg: "#F0FDFA",
    grad: "from-teal-500 to-emerald-600",
  },
  {
    icon: Palette,
    title: "Interior Styling",
    desc: "Curated colour palettes, material selection, and furniture curation that create a cohesive, timeless aesthetic.",
    tags: ["Colour", "Materials", "Furniture"],
    tagColors: [
      "bg-amber-100 text-amber-700",
      "bg-yellow-100 text-yellow-700",
      "bg-orange-100 text-orange-700",
    ],
    borderColor: "#B45309",
    titleColor: "#B45309",
    bg: "#FFFBEB",
    grad: "from-amber-500 to-orange-600",
  },
  {
    icon: Sofa,
    title: "Modular Furniture",
    desc: "Bespoke modular kitchens, wardrobes, TV units, and storage crafted for elegance, functionality, and durability.",
    tags: ["Kitchens", "Wardrobes", "Storage"],
    tagColors: [
      "bg-rose-100 text-rose-700",
      "bg-pink-100 text-pink-700",
      "bg-red-100 text-red-700",
    ],
    borderColor: "#BE123C",
    titleColor: "#BE123C",
    bg: "#FFF1F2",
    grad: "from-rose-500 to-pink-600",
  },
  {
    icon: Layers,
    title: "False Ceiling & Lighting",
    desc: "Dramatic gypsum and POP ceiling designs paired with layered lighting strategies that set the perfect mood.",
    tags: ["Gypsum", "POP", "LED Lighting"],
    tagColors: [
      "bg-blue-100 text-blue-700",
      "bg-indigo-100 text-indigo-700",
      "bg-sky-100 text-sky-700",
    ],
    borderColor: "#1E40AF",
    titleColor: "#1E40AF",
    bg: "#EFF6FF",
    grad: "from-blue-500 to-indigo-600",
  },
  {
    icon: Hammer,
    title: "Turnkey Execution",
    desc: "End-to-end project management — design, procurement, execution, and handover — with zero compromise on quality.",
    tags: ["3D Design", "Execution", "Handover"],
    tagColors: [
      "bg-green-100 text-green-700",
      "bg-emerald-100 text-emerald-700",
      "bg-teal-100 text-teal-700",
    ],
    borderColor: "#065F46",
    titleColor: "#065F46",
    bg: "#ECFDF5",
    grad: "from-green-500 to-emerald-700",
  },
];

const whyChoose = [
  {
    icon: Award,
    title: "12+ Years of Excellence",
    desc: "Over a decade of transforming spaces — our experience speaks through every project we deliver.",
    color: "text-violet-500",
    bg: "bg-violet-50",
  },
  {
    icon: Sparkles,
    title: "3D Design Included",
    desc: "Every project includes detailed 3D visualisation so you see exactly how your space looks before execution begins.",
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    icon: Clock,
    title: "45-Day Handover",
    desc: "We commit to timelines and deliver on them. A 2BHK project is typically completed in 45–60 days.",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: TrendingUp,
    title: "Transparent Pricing",
    desc: "No hidden charges, ever. Detailed itemised quotations so you know exactly where every rupee goes.",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
];

const stats = [
  { value: "500+", label: "Projects Completed", icon: Award },
  { value: "12+", label: "Years Experience", icon: Clock },
  { value: "1200+", label: "Happy Clients", icon: Users },
  { value: "4.9★", label: "Client Rating", icon: Star },
];

const howItWorks = [
  {
    step: "01",
    icon: PhoneCall,
    title: "Free Consultation",
    desc: "Book a free site visit. Our designer understands your vision, space, and budget.",
    color: "from-violet-500 to-purple-700",
  },
  {
    step: "02",
    icon: Eye,
    title: "3D Design",
    desc: "Receive detailed 3D visualisations and material mood boards. Revise until you love it.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    step: "03",
    icon: CheckCircle,
    title: "Approval & Quote",
    desc: "Sign off on the final design and receive a transparent, itemised quotation.",
    color: "from-teal-500 to-emerald-600",
  },
  {
    step: "04",
    icon: Sparkles,
    title: "Execution & Handover",
    desc: "Our skilled team executes with precision. We hand over your dream space on time.",
    color: "from-amber-500 to-orange-600",
  },
];

const featureBanner = [
  {
    icon: Sparkles,
    title: "3D Visualisation",
    sub: "See it before we build it",
    color: "text-violet-500",
    bg: "bg-violet-50",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    sub: "Premium materials only",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: Star,
    title: "Rated Studio",
    sub: "4.9 / 5 client rating",
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    sub: "45-day handover promise",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
];

// ── Component ──────────────────────────────────────────────────────────────────

export default function Services() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState({});
  const sectionRefs = useRef({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const observers = [];
    Object.entries(sectionRefs.current).forEach(([key, el]) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setVisible((v) => ({ ...v, [key]: true }));
        },
        { threshold: 0.12 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const ref = (key) => (el) => {
    sectionRefs.current[key] = el;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');
        *,*::before,*::after { box-sizing:border-box; font-family:'DM Sans',sans-serif; }
        body { margin:0; padding:0; background:#FAFAF8; }

        @keyframes blob {
          0%,100%{ transform:translate(0,0) scale(1); }
          33%    { transform:translate(20px,-30px) scale(1.06); }
          66%    { transform:translate(-12px,12px) scale(0.95); }
        }
        .blob { animation:blob 10s infinite ease-in-out; }
        .bd2  { animation-delay:3s; }
        .bd4  { animation-delay:6s; }

        @keyframes fadeUp   { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideDown{ from{opacity:0;transform:translateY(-28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scaleUp  { from{opacity:0;transform:scale(0.88)} to{opacity:1;transform:scale(1)} }
        @keyframes shimmerSlide { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }

        .anim-slideDown { animation:slideDown .7s ease-out forwards; }
        .anim-scaleUp   { animation:scaleUp .6s ease-out forwards; }
        .anim-fadeUp    { animation:fadeUp .7s ease-out forwards; }
        .anim-float     { animation:float 4s ease-in-out infinite; }

        .d0{animation-delay:0s}  .d1{animation-delay:.1s}
        .d2{animation-delay:.2s} .d3{animation-delay:.3s}
        .d4{animation-delay:.4s} .d5{animation-delay:.5s}

        /* brand pill */
        .s2-pill {
          display:inline-flex; align-items:center; gap:6px;
          background:#F5F3FF; color:#6D28D9;
          border:1.5px solid #DDD6FE; border-radius:9999px;
          padding:7px 16px; font-size:.74rem; font-weight:800; letter-spacing:.06em;
        }
        .s2-pill-dark {
          display:inline-flex; align-items:center; gap:6px;
          background:rgba(255,255,255,.18); color:#fff;
          border:1.5px solid rgba(255,255,255,.35); border-radius:9999px;
          padding:7px 16px; font-size:.74rem; font-weight:800; letter-spacing:.06em;
        }

        /* shimmer gradient title */
        .gradient-text {
          background:linear-gradient(90deg,#C4B5FD,#fff 60%,#C4B5FD);
          background-size:200% auto;
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-clip:text;
          animation:shimmerSlide 3s linear infinite;
        }

        /* service card */
        .svc-card {
          background:#fff; border-radius:24px;
          border:1.5px solid #EDE9FE; border-top:4px solid;
          box-shadow:0 4px 20px rgba(0,0,0,.05);
          padding:32px 26px;
          transition:transform .3s, box-shadow .3s, border-color .3s;
          opacity:0;
        }
        .svc-card:hover { transform:translateY(-10px); box-shadow:0 24px 56px rgba(124,58,237,.12); }
        .svc-card:hover .icon-wrap { transform:scale(1.1) rotate(5deg); }
        .icon-wrap {
          display:inline-flex; align-items:center; justify-content:center;
          width:60px; height:60px; border-radius:18px; color:#fff;
          margin-bottom:18px; box-shadow:0 8px 20px rgba(0,0,0,.16); transition:transform .3s;
        }
        .tag-chip { display:inline-block; border-radius:9999px; padding:3px 12px; font-size:.72rem; font-weight:700; }

        /* why card */
        .why-card {
          background:#fff; border-radius:20px;
          border:1.5px solid #F1F5F9;
          box-shadow:0 4px 18px rgba(0,0,0,.05);
          padding:28px 24px;
          transition:transform .3s, box-shadow .3s, border-color .3s;
          opacity:0;
        }
        .why-card:hover { transform:translateY(-8px); box-shadow:0 20px 48px rgba(124,58,237,.12); border-color:#C4B5FD; }

        /* step card */
        .step-card {
          background:#fff; border-radius:22px;
          border:1.5px solid #EDE9FE;
          box-shadow:0 4px 18px rgba(0,0,0,.06);
          padding:36px 24px; text-align:center;
          transition:transform .3s, box-shadow .3s;
          opacity:0; position:relative;
        }
        .step-card:hover { transform:translateY(-10px); box-shadow:0 24px 56px rgba(124,58,237,.13); }
        .step-badge {
          position:absolute; top:-16px; left:50%; transform:translateX(-50%);
          background:linear-gradient(135deg,#7C3AED,#4C1D95);
          color:#fff; font-size:.72rem; font-weight:900; letter-spacing:.1em;
          padding:4px 14px; border-radius:9999px;
          box-shadow:0 4px 12px rgba(124,58,237,.4);
        }

        /* stat card */
        .stat-card {
          background:rgba(255,255,255,.15); backdrop-filter:blur(12px);
          border-radius:22px; padding:28px; text-align:center;
          box-shadow:0 8px 32px rgba(0,0,0,.1);
          transition:background .3s, transform .3s;
        }
        .stat-card:hover { background:rgba(255,255,255,.25); transform:translateY(-5px); }

        /* feature banner */
        .feat-banner-item {
          display:flex; align-items:center; gap:14px;
          background:#fff; border:1.5px solid #EDE9FE;
          border-radius:18px; padding:16px 20px;
          transition:all .25s; box-shadow:0 2px 10px rgba(0,0,0,.04);
        }
        .feat-banner-item:hover { border-color:#C4B5FD; box-shadow:0 8px 28px rgba(124,58,237,.12); transform:translateY(-4px); }

        /* buttons */
        .btn-primary {
          display:inline-flex; align-items:center; gap:8px;
          background:#fff; color:#7C3AED; font-weight:800;
          border-radius:18px; padding:16px 36px; font-size:1rem;
          box-shadow:0 8px 28px rgba(0,0,0,.15);
          transition:all .25s; border:none; cursor:pointer;
        }
        .btn-primary:hover { background:#F5F3FF; transform:scale(1.05); }
        .btn-outline {
          display:inline-flex; align-items:center; gap:8px;
          background:transparent; color:#fff; font-weight:700;
          border-radius:18px; padding:15px 34px; font-size:1rem;
          border:2px solid rgba(255,255,255,.7); cursor:pointer;
          transition:all .25s;
        }
        .btn-outline:hover { background:rgba(255,255,255,.12); border-color:#fff; }
      `}</style>

      <div className="text-gray-800">
        {/* ── HERO ── */}
        <section
          className="relative overflow-hidden text-white py-28 px-6 md:px-14"
          style={{
            background:
              "linear-gradient(135deg,#7C3AED 0%,#6D28D9 60%,#4C1D95 100%)",
          }}
        >
          <div
            className="absolute top-8 left-8 w-80 h-80 rounded-full blur-3xl opacity-10 blob"
            style={{ background: "#C4B5FD" }}
          />
          <div className="absolute bottom-8 right-8 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 blob bd2" />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="s2-pill-dark mb-6 justify-center anim-slideDown d0">
              <Sparkles className="w-4 h-4" />
              WHAT WE OFFER
            </div>
            <h1
              className="text-5xl md:text-6xl font-black leading-tight mb-5 anim-slideDown d1"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              Our <span className="gradient-text">Services</span>
            </h1>
            <p
              className="text-xl leading-relaxed max-w-2xl mx-auto mb-10 anim-fadeUp d2 font-medium"
              style={{ color: "#DDD6FE" }}
            >
              From concept to handover — discover every design and execution
              service S2 Urban Gaze Interior offers to transform your space.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center anim-fadeUp d3">
              <button
                onClick={() => navigate("/contact")}
                className="btn-primary"
              >
                <PhoneCall className="w-5 h-5" />
                Book Free Consultation
                <ChevronRight className="w-4 h-4" />
              </button>
              <button onClick={() => navigate("/")} className="btn-outline">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </button>
            </div>
          </div>
        </section>

        {/* Wave Hero → Services */}
        <div
          style={{
            background: "linear-gradient(135deg,#7C3AED,#4C1D95)",
            marginTop: "-2px",
          }}
        >
          <svg
            viewBox="0 0 1440 80"
            className="w-full block"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,0 C360,80 1080,0 1440,60 L1440,80 L0,80 Z"
              fill="#F5F3FF"
            />
          </svg>
        </div>

        {/* ── SERVICES GRID ── */}
        <section
          ref={ref("services")}
          className="py-24 px-6 md:px-14"
          style={{ background: "linear-gradient(to bottom,#F5F3FF,#FAFAF8)" }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <div className="s2-pill mb-5 justify-center">
                <Palette className="w-4 h-4" />
                CORE SERVICES
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-3"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Everything You{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Need
                </span>
              </h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto font-medium">
                A complete suite of interior design services under one roof
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {services.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className={`svc-card ${visible.services ? `anim-scaleUp d${i}` : ""}`}
                    style={{ borderTopColor: s.borderColor }}
                  >
                    <div className={`icon-wrap bg-gradient-to-br ${s.grad}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3
                      className="text-xl font-black mb-3"
                      style={{ color: s.titleColor }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 font-medium">
                      {s.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {s.tags.map((tag, ti) => (
                        <span
                          key={tag}
                          className={`tag-chip ${s.tagColors[ti]}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Wave Services → How It Works */}
        <div style={{ background: "#FAFAF8", marginTop: "-2px" }}>
          <svg
            viewBox="0 0 1440 80"
            className="w-full block"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,60 C480,0 960,80 1440,20 L1440,80 L0,80 Z"
              fill="#fff"
            />
          </svg>
        </div>

        {/* ── HOW IT WORKS ── */}
        <section ref={ref("how")} className="py-24 px-6 md:px-14 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="s2-pill mb-5 justify-center">
                <Sparkles className="w-4 h-4" />
                HOW IT WORKS
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-3"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                From Consultation to{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  Handover
                </span>
              </h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto font-medium">
                4 simple steps to your dream space
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {howItWorks.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div
                    key={h.step}
                    className={`step-card ${visible.how ? `anim-fadeUp d${i}` : ""}`}
                  >
                    <div className="step-badge">{h.step}</div>
                    <div
                      className={`icon-wrap bg-gradient-to-br ${h.color} mx-auto mt-2`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-black text-gray-900 text-lg mb-2">
                      {h.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed font-medium">
                      {h.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Wave How → Why */}
        <div
          style={{
            background: "linear-gradient(135deg,#F5F3FF,#EDE9FE)",
            marginTop: "-2px",
          }}
        >
          <svg
            viewBox="0 0 1440 80"
            className="w-full block"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,20 C360,80 1080,0 1440,50 L1440,80 L0,80 Z"
              fill="#fff"
            />
          </svg>
        </div>

        {/* ── WHY CHOOSE US ── */}
        <section
          ref={ref("why")}
          className="py-24 px-6 md:px-14 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg,#F5F3FF 0%,#EDE9FE 100%)",
          }}
        >
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10 blob"
            style={{ background: "#C4B5FD" }}
          />
          <div
            className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-10 blob bd2"
            style={{ background: "#DDD6FE" }}
          />
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-12">
              <div className="s2-pill mb-5 justify-center">
                <Leaf className="w-4 h-4" />
                WHY S2 URBAN GAZE
              </div>
              <h2
                className="text-4xl md:text-5xl font-black text-gray-900 mb-3"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Built for Design,{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg,#7C3AED,#5B21B6)",
                  }}
                >
                  By Experts
                </span>
              </h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto font-medium">
                What makes our studio different
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChoose.map((w, i) => {
                const Icon = w.icon;
                return (
                  <div
                    key={w.title}
                    className={`why-card ${visible.why ? `anim-fadeUp d${i}` : ""}`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${w.bg}`}
                      >
                        <Icon className={`w-7 h-7 ${w.color}`} />
                      </div>
                      <div>
                        <h3 className="font-black text-gray-900 text-lg mb-1">
                          {w.title}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed font-medium">
                          {w.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Wave Why → Stats */}
        <div
          style={{
            background: "linear-gradient(135deg,#7C3AED,#4C1D95)",
            marginTop: "-2px",
          }}
        >
          <svg
            viewBox="0 0 1440 80"
            className="w-full block"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,50 C480,0 960,80 1440,30 L1440,80 L0,80 Z"
              fill="#EDE9FE"
            />
          </svg>
        </div>

        {/* ── STATS ── */}
        <section
          className="relative py-20 px-6 overflow-hidden"
          style={{
            background: "linear-gradient(135deg,#7C3AED,#6D28D9,#4C1D95)",
          }}
        >
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl opacity-10" />
          <div
            className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-3xl opacity-10"
            style={{ background: "#A78BFA" }}
          />
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-14">
              <h2
                className="text-3xl sm:text-5xl font-black text-white mb-4"
                style={{ fontFamily: "'Playfair Display',serif" }}
              >
                Numbers That Speak
              </h2>
              <p
                className="text-lg max-w-xl mx-auto font-medium"
                style={{ color: "#DDD6FE" }}
              >
                Over a decade of delivering design excellence across India.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map(({ value, label, icon: Icon }) => (
                <div key={label} className="stat-card">
                  <div
                    className="flex justify-center mb-3"
                    style={{ color: "#C4B5FD" }}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <div
                    className="text-4xl sm:text-5xl font-black mb-2 bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(to bottom,#fff,#C4B5FD)",
                      fontFamily: "'Playfair Display',serif",
                    }}
                  >
                    {value}
                  </div>
                  <div
                    className="text-xs font-black uppercase tracking-widest"
                    style={{ color: "#DDD6FE" }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Wave Stats → Banner */}
        <div style={{ background: "#fff", marginTop: "-2px" }}>
          <svg
            viewBox="0 0 1440 80"
            className="w-full block"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,30 C360,80 1080,0 1440,60 L1440,80 L0,80 Z"
              fill="#7C3AED"
            />
          </svg>
        </div>

        {/* ── FEATURE BANNER ── */}
        <section className="py-14 bg-white border-b border-purple-100">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featureBanner.map(({ icon: Icon, title, sub, color, bg }) => (
                <div key={title} className="feat-banner-item">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${bg}`}
                  >
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <div>
                    <div className="font-black text-gray-900 text-sm">
                      {title}
                    </div>
                    <div className="text-xs text-gray-500 font-semibold mt-0.5">
                      {sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Wave Banner → CTA */}
        <div
          style={{
            background: "linear-gradient(135deg,#7C3AED,#4C1D95)",
            marginTop: "-2px",
          }}
        >
          <svg
            viewBox="0 0 1440 80"
            className="w-full block"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,60 C480,10 960,80 1440,20 L1440,80 L0,80 Z"
              fill="#fff"
            />
          </svg>
        </div>

        {/* ── CTA ── */}
        <section
          className="relative py-28 px-6 text-center overflow-hidden"
          style={{
            background: "linear-gradient(135deg,#7C3AED 0%,#4C1D95 100%)",
          }}
        >
          <div className="absolute top-0 left-10 w-64 h-64 bg-white rounded-full blur-3xl opacity-10 blob" />
          <div
            className="absolute bottom-0 right-10 w-80 h-80 rounded-full blur-3xl opacity-10 blob bd2"
            style={{ background: "#C4B5FD" }}
          />
          <div className="max-w-3xl mx-auto relative z-10">
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 anim-float"
              style={{
                background: "rgba(255,255,255,.2)",
                backdropFilter: "blur(8px)",
              }}
            >
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2
              className="text-4xl md:text-5xl font-black text-white mb-5"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              Ready to Transform Your Space?
            </h2>
            <p
              className="text-lg mb-10 max-w-xl mx-auto leading-relaxed font-medium"
              style={{ color: "#DDD6FE" }}
            >
              Book a free consultation today. Our designers will visit your site
              and create a vision that's uniquely yours.
            </p>
            <button
              onClick={() => navigate("/contact")}
              className="group inline-flex items-center gap-3 bg-white font-black text-lg px-10 py-5 rounded-2xl shadow-2xl transition-all hover:scale-105"
              style={{ color: "#7C3AED" }}
            >
              <PhoneCall className="w-6 h-6" />
              Book Free Consultation
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
