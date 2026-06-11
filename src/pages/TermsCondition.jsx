import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  FileText,
  ShoppingCart,
  Truck,
  Lock,
  Copyright,
  AlertTriangle,
  UserX,
  Scale,
  ChevronDown,
  ChevronUp,
  Mail,
  PhoneCall,
  ArrowRight,
  Star,
  CheckCircle,
  Leaf,
  Clock,
} from "lucide-react";

/* ─────────────── DATA ─────────────── */

const sections = [
  {
    id: "acceptance",
    icon: <FileText className="w-6 h-6" />,
    title: "1. Acceptance of Terms",
    color: "#7C3AED",
    bg: "#EDE9FE",
    content: [
      "By downloading, installing, or using the S2 Urban Gaze Interior application or website, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our platform.",
      "These Terms constitute a legally binding agreement between you (the 'User') and S2 Urban Gaze Interior ('Company', 'we', 'us', or 'our'). We reserve the right to update these Terms at any time, and continued use of the platform constitutes your acceptance of any changes.",
      "Users must be at least 18 years of age or have parental/guardian consent to use the S2 Urban Gaze Interior platform. By using our services, you confirm that you meet these requirements.",
    ],
  },
  {
    id: "services",
    icon: <Shield className="w-6 h-6" />,
    title: "2. Use of Services",
    color: "#0F766E",
    bg: "#CCFBF1",
    content: [
      "S2 Urban Gaze Interior provides an interior design and execution platform, including design consultations, project management, material selection, and delivery coordination. We grant you a limited, non-exclusive, non-transferable license to use our services for lawful purposes only.",
      "You agree not to misuse our platform — including but not limited to: attempting to gain unauthorized access, transmitting harmful code, scraping data without consent, or using the service for any fraudulent or unlawful activity.",
      "We reserve the right to suspend or terminate your account if we believe you are violating these Terms, without prior notice and without liability.",
    ],
  },
  {
    id: "orders",
    icon: <ShoppingCart className="w-6 h-6" />,
    title: "3. Orders & Payments",
    color: "#B45309",
    bg: "#FEF3C7",
    content: [
      "All project bookings and orders placed through S2 Urban Gaze Interior are subject to availability and confirmation. We reserve the right to cancel or limit orders at our discretion, including for suspected fraudulent activity or resource unavailability.",
      "Prices listed on our platform are subject to change without notice. Payments are processed through secure third-party gateways and must be completed as per the agreed payment schedule.",
      "Refunds and cancellations are governed by our separate Refund Policy. Project deposits may be non-refundable depending on the stage of work completed, but defective or incorrectly executed work may be eligible for rectification at our discretion.",
    ],
  },
  {
    id: "delivery",
    icon: <Truck className="w-6 h-6" />,
    title: "4. Project & Delivery Policy",
    color: "#1E40AF",
    bg: "#DBEAFE",
    content: [
      "Project timelines are estimates and may vary based on your location, project scope, and external factors such as material availability or site conditions. S2 Urban Gaze Interior will make commercially reasonable efforts to complete projects within agreed timeframes.",
      "You are responsible for providing accurate site information and ensuring access for our team. We cannot be held liable for delays caused by incorrect information, inaccessible locations, or absence of the client during critical project phases.",
      "Material deliveries may require signature or ID verification. Our delivery and execution partners are trained professionals who adhere to safety and quality standards.",
    ],
  },
  {
    id: "privacy",
    icon: <Lock className="w-6 h-6" />,
    title: "5. Privacy & Data",
    color: "#BE123C",
    bg: "#FFE4E6",
    content: [
      "We collect and process personal data as outlined in our Privacy Policy, which is incorporated by reference into these Terms. By using S2 Urban Gaze Interior, you consent to our data practices including collection of usage data, preferences, and project history.",
      "We implement industry-standard security measures to protect your data. However, no system is completely secure and we cannot guarantee absolute protection against breaches beyond our reasonable control.",
      "We do not sell your personal information to third parties. Data may be shared with service providers (e.g., material vendors, contractors, delivery partners) only as necessary to fulfill your project and improve our services.",
    ],
  },
  {
    id: "intellectual",
    icon: <Copyright className="w-6 h-6" />,
    title: "6. Intellectual Property",
    color: "#065F46",
    bg: "#D1FAE5",
    content: [
      "All content on the S2 Urban Gaze Interior platform — including but not limited to logos, design concepts, graphics, text, software, and 3D renders — is the exclusive property of S2 Urban Gaze Interior and is protected by applicable intellectual property laws.",
      "You may not copy, reproduce, distribute, modify, or create derivative works from any design concepts or content on our platform without prior written consent from S2 Urban Gaze Interior.",
      "If you believe any content on our platform infringes your intellectual property rights, please contact us at rajurana230@gmail.com with the relevant details and we will respond promptly.",
    ],
  },
  {
    id: "liability",
    icon: <AlertTriangle className="w-6 h-6" />,
    title: "7. Limitation of Liability",
    color: "#7C3AED",
    bg: "#EDE9FE",
    content: [
      "To the maximum extent permitted by law, S2 Urban Gaze Interior shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of, or inability to use, our platform or services.",
      "Our total liability for any claim arising out of or related to these Terms or our services shall not exceed the amount you paid to us in the three (3) months preceding the claim.",
      "Some jurisdictions do not allow the exclusion of certain warranties or limitations of liability. In such cases, our liability is limited to the fullest extent permitted by applicable law.",
    ],
  },
  {
    id: "termination",
    icon: <UserX className="w-6 h-6" />,
    title: "8. Account Termination",
    color: "#0F766E",
    bg: "#CCFBF1",
    content: [
      "You may close your S2 Urban Gaze Interior account at any time by contacting our support team or through the account settings within the app. Ongoing projects will be completed or handed over before termination.",
      "We reserve the right to suspend or permanently terminate accounts found to be in violation of these Terms, without prior notice. In such cases, any remaining account balance may be forfeited.",
      "Upon termination, your license to use S2 Urban Gaze Interior immediately ceases. Provisions that by their nature should survive termination (including intellectual property, limitation of liability, and dispute resolution) shall continue to apply.",
    ],
  },
  {
    id: "governing",
    icon: <Scale className="w-6 h-6" />,
    title: "9. Governing Law & Disputes",
    color: "#B45309",
    bg: "#FEF3C7",
    content: [
      "These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these Terms will be subject to the exclusive jurisdiction of courts in your registered state of business.",
      "Before resorting to legal action, both parties agree to attempt to resolve disputes amicably through good-faith negotiation for a minimum of 30 days.",
      "If you have questions or concerns about these Terms, please reach out to us at rajurana230@gmail.com before taking any formal steps.",
    ],
  },
];

/* ─────────────── SECTION CARD ─────────────── */
function SectionCard({ section, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        border: "1.5px solid #F1F5F9",
        borderTop: `4px solid ${section.color}`,
        boxShadow: "0 2px 12px rgba(0,0,0,.04)",
        overflow: "hidden",
        transition: "box-shadow .3s, border-color .3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 12px 36px rgba(124,58,237,.1)";
        e.currentTarget.style.borderLeftColor = "#C4B5FD";
        e.currentTarget.style.borderRightColor = "#C4B5FD";
        e.currentTarget.style.borderBottomColor = "#C4B5FD";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,.04)";
        e.currentTarget.style.borderLeftColor = "#F1F5F9";
        e.currentTarget.style.borderRightColor = "#F1F5F9";
        e.currentTarget.style.borderBottomColor = "#F1F5F9";
      }}
    >
      {/* header */}
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "22px 26px",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            flexShrink: 0,
            background: section.bg,
            color: section.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {section.icon}
        </div>
        <span
          style={{
            flex: 1,
            fontWeight: 800,
            fontSize: "1rem",
            color: "#111827",
            fontFamily: "'DM Sans',sans-serif",
            lineHeight: 1.3,
          }}
        >
          {section.title}
        </span>
        <div style={{ flexShrink: 0, color: open ? "#7C3AED" : "#9CA3AF" }}>
          {open ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </div>
      </button>

      {/* body */}
      <div
        style={{
          maxHeight: open ? 1000 : 0,
          overflow: "hidden",
          transition: "max-height .45s cubic-bezier(.4,0,.2,1)",
        }}
      >
        <ul
          style={{
            listStyle: "none",
            padding: "0 26px 24px",
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: 0,
          }}
        >
          {section.content.map((text, i) => (
            <li
              key={i}
              style={{
                fontSize: ".875rem",
                color: "#6B7280",
                lineHeight: 1.8,
                padding: "12px 0",
                borderBottom:
                  i < section.content.length - 1 ? "1px solid #F3F4F6" : "none",
                borderLeft: `3px solid ${section.bg}`,
                paddingLeft: 14,
                marginLeft: 0,
                fontFamily: "'DM Sans',sans-serif",
              }}
            >
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ─────────────── TERMS & CONDITIONS ─────────────── */
export default function TermsAndConditions() {
  const navigate = useNavigate();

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
        .blob  { animation:blob 10s infinite ease-in-out; }
        .bd2   { animation-delay:3s; }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes float {
          0%,100% { transform:translateY(0); }
          50%     { transform:translateY(-14px); }
        }
        .fu  { animation:fadeUp .8s ease both; }
        .fu2 { animation:fadeUp .8s .15s ease both; }
        .fu3 { animation:fadeUp .8s .30s ease both; }
        .fu4 { animation:fadeUp .8s .45s ease both; }
        .float-anim { animation:float 4s ease-in-out infinite; }

        .brand-pill-dark {
          display:inline-flex; align-items:center; gap:7px;
          background:rgba(255,255,255,.12); backdrop-filter:blur(8px);
          border:1.5px solid rgba(255,255,255,.3); border-radius:9999px;
          padding:6px 16px; font-size:.73rem; font-weight:700;
          letter-spacing:.06em; text-transform:uppercase; color:#fff;
        }
        .brand-dot-dark {
          width:7px; height:7px; border-radius:50%;
          background:#C4B5FD; box-shadow:0 0 6px #A78BFA;
        }

        .sec-label {
          display:inline-flex; align-items:center; gap:6px;
          background:#F5F3FF; color:#6D28D9;
          border:1.5px solid #DDD6FE; border-radius:9999px;
          padding:6px 16px; font-size:.73rem; font-weight:700;
          letter-spacing:.06em; text-transform:uppercase;
          margin-bottom:1.2rem;
        }

        .toc-item {
          display:flex; align-items:center; gap:10px;
          padding:10px 14px; border-radius:12px;
          text-decoration:none; color:#374151;
          font-size:.875rem; font-weight:700;
          border:1.5px solid #F1F5F9;
          background:#fff;
          transition:all .22s;
        }
        .toc-item:hover {
          border-color:#C4B5FD; color:#7C3AED;
          background:#F5F3FF;
          transform:translateX(4px);
        }
        .toc-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }

        .stat-card {
          background:rgba(255,255,255,.13); backdrop-filter:blur(14px);
          border-radius:22px; padding:28px; text-align:center;
          border:1.5px solid rgba(255,255,255,.25);
          transition:background .3s, transform .3s;
        }
        .stat-card:hover { background:rgba(255,255,255,.22); transform:translateY(-6px); }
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

          <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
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
                <Scale className="w-10 h-10 text-white" />
              </div>
            </div>

            <h1
              className="text-5xl md:text-6xl font-black text-white leading-tight mb-5 fu2"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              Terms &{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(to right,#E9D5FF,#C4B5FD)",
                }}
              >
                Conditions
              </span>
            </h1>

            <p className="text-purple-200 text-lg leading-relaxed max-w-xl mx-auto mb-6 fu3">
              Please read these terms carefully before using the S2 Urban Gaze
              Interior platform. These terms govern your use of our interior
              design and project execution services.
            </p>

            <div
              className="fu4 inline-flex items-center gap-2 text-sm font-semibold text-purple-300"
              style={{
                background: "rgba(255,255,255,.1)",
                borderRadius: 9999,
                padding: "8px 18px",
                border: "1px solid rgba(255,255,255,.2)",
              }}
            >
              <Clock className="w-4 h-4" />
              Last updated: June 1, 2025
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

        {/* ══ MAIN CONTENT ══ */}
        <section
          className="py-24 px-6 md:px-14"
          style={{ background: "#FAFAF8" }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-10">
              {/* ── LEFT: TOC (sticky) ── */}
              <aside style={{ width: "100%", maxWidth: 280, flexShrink: 0 }}>
                <div style={{ position: "sticky", top: 100 }}>
                  <div className="sec-label">
                    <Scale className="w-4 h-4" />
                    Contents
                  </div>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 6 }}
                  >
                    {sections.map((s) => (
                      <a key={s.id} href={`#${s.id}`} className="toc-item">
                        <div
                          className="toc-dot"
                          style={{ background: s.color }}
                        />
                        <span>{s.title}</span>
                      </a>
                    ))}
                  </div>

                  {/* help card */}
                  <div
                    style={{
                      marginTop: 24,
                      background: "#fff",
                      borderRadius: 18,
                      padding: "22px 20px",
                      border: "1.5px solid #DDD6FE",
                      borderTop: "4px solid #7C3AED",
                      boxShadow: "0 4px 18px rgba(124,58,237,.08)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 12,
                          background: "#EDE9FE",
                          color: "#7C3AED",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Mail className="w-5 h-5" />
                      </div>
                      <p
                        style={{
                          fontWeight: 800,
                          fontSize: ".9rem",
                          color: "#111827",
                          margin: 0,
                        }}
                      >
                        Have Questions?
                      </p>
                    </div>
                    <p
                      style={{
                        fontSize: ".78rem",
                        color: "#6B7280",
                        lineHeight: 1.7,
                        marginBottom: 14,
                      }}
                    >
                      Contact our team and we'll respond within 48 hours.
                    </p>
                    <a
                      href="mailto:rajurana230@gmail.com"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        background: "linear-gradient(135deg,#7C3AED,#6D28D9)",
                        color: "#fff",
                        fontWeight: 800,
                        fontSize: ".82rem",
                        borderRadius: 10,
                        padding: "10px 14px",
                        textDecoration: "none",
                        transition: "all .22s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow =
                          "0 8px 20px rgba(124,58,237,.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "none";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <Mail className="w-4 h-4" />
                      rajurana230@gmail.com
                    </a>
                  </div>
                </div>
              </aside>

              {/* ── RIGHT: Sections ── */}
              <div style={{ flex: 1, minWidth: 0 }}>
                {/* intro card */}
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 20,
                    padding: "28px 30px",
                    border: "1.5px solid #F1F5F9",
                    borderTop: "4px solid #7C3AED",
                    boxShadow: "0 2px 14px rgba(0,0,0,.05)",
                    marginBottom: 20,
                  }}
                >
                  <div className="sec-label">
                    <Leaf className="w-4 h-4" />
                    Introduction
                  </div>
                  <p
                    style={{
                      fontSize: ".9rem",
                      color: "#6B7280",
                      lineHeight: 1.85,
                      margin: 0,
                    }}
                  >
                    At{" "}
                    <strong style={{ color: "#7C3AED" }}>
                      S2 Urban Gaze Interior
                    </strong>
                    , we are committed to delivering exceptional design
                    experiences with full transparency. These Terms and
                    Conditions govern your use of our website and services. By
                    engaging with our platform, you agree to be bound by the
                    terms described below.
                  </p>
                </div>

                {/* section cards */}
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  {sections.map((s, i) => (
                    <div key={s.id} id={s.id}>
                      <SectionCard section={s} defaultOpen={i === 0} />
                    </div>
                  ))}
                </div>

                {/* footer note */}
                <div
                  style={{
                    marginTop: 28,
                    borderRadius: 18,
                    padding: "24px 28px",
                    background: "linear-gradient(135deg,#F5F3FF,#EDE9FE)",
                    border: "1.5px solid #DDD6FE",
                    textAlign: "center",
                  }}
                >
                  <p
                    style={{
                      fontSize: ".82rem",
                      color: "#6B7280",
                      lineHeight: 1.8,
                      margin: 0,
                    }}
                  >
                    Questions about these terms? Email us at{" "}
                    <a
                      href="mailto:rajurana230@gmail.com"
                      style={{
                        color: "#7C3AED",
                        fontWeight: 700,
                        textDecoration: "none",
                      }}
                    >
                      rajurana230@gmail.com
                    </a>
                    <br />
                    <span style={{ color: "#9CA3AF" }}>
                      © 2025 S2 Urban Gaze Interior. All rights reserved.
                    </span>
                  </p>
                </div>
              </div>
            </div>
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
          <div className="max-w-5xl mx-auto relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "500+", label: "Projects Completed" },
              { value: "12+", label: "Years Experience" },
              { value: "1200+", label: "Happy Clients" },
              { value: "4.9★", label: "Client Rating" },
            ].map(({ value, label }) => (
              <div key={label} className="stat-card">
                <div
                  className="text-4xl font-black mb-2 bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(to bottom,#fff,#C4B5FD)",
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
              className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight"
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
