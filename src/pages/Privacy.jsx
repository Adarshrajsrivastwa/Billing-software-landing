import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Lock,
  Eye,
  Share2,
  Cookie,
  UserCheck,
  Clock,
  Baby,
  Mail,
  ChevronDown,
  ChevronUp,
  PhoneCall,
  ArrowRight,
  Star,
  CheckCircle,
  Leaf,
} from "lucide-react";

/* ─────────────── DATA ─────────────── */

const sections = [
  {
    id: "information-collect",
    icon: <Eye className="w-6 h-6" />,
    title: "1. Information We Collect",
    color: "#7C3AED",
    bg: "#EDE9FE",
    content: [
      "Personal Information: When you engage with S2 Urban Gaze, we collect details such as your name, email address, phone number, and project address — necessary to provide our design and execution services.",
      "Usage Data: We automatically collect data about how you interact with our website — including pages visited, time spent, device type, browser, and IP address — to improve your experience and our services.",
      "Project Data: Details of every design consultation, project brief, material selection, and communication with our design team are stored securely to ensure seamless project delivery.",
      "Location Data: With your permission, we collect location information to facilitate site visits, delivery of materials, and project execution at your premises.",
    ],
  },
  {
    id: "how-we-use",
    icon: <UserCheck className="w-6 h-6" />,
    title: "2. How We Use Your Information",
    color: "#0F766E",
    bg: "#CCFBF1",
    content: [
      "Service Delivery: Your personal and project information is used to plan, design, and execute your interior project. We share necessary details with our vendors and execution partners solely for this purpose.",
      "Platform Improvement: Usage data helps us understand how clients interact with our website so we can improve features, fix issues, and personalise your experience.",
      "Communications: We use your contact details to send consultation confirmations, project updates, design proposals, and important service announcements.",
      "Security & Verification: We analyse account activity to detect suspicious behaviour, prevent fraud, and ensure the safety and integrity of all client and project data.",
    ],
  },
  {
    id: "data-sharing",
    icon: <Share2 className="w-6 h-6" />,
    title: "3. Data Sharing & Disclosure",
    color: "#B45309",
    bg: "#FEF3C7",
    content: [
      "Service Partners: We share your data with trusted third-party partners — such as material suppliers, contractors, and cloud infrastructure providers — only to the extent necessary to deliver your project.",
      "We Never Sell Your Data: S2 Urban Gaze does not sell, rent, or trade your personal information to advertisers or third parties for their marketing purposes. Your data is yours.",
      "Legal Requirements: We may disclose your information if required by law, court order, or government authority, or to protect the rights, safety, and security of S2 Urban Gaze, our clients, or the public.",
      "Business Transfers: In the event of a merger or acquisition, your data may be transferred to the new entity. We will notify you before such a transfer takes effect.",
    ],
  },
  {
    id: "data-security",
    icon: <Lock className="w-6 h-6" />,
    title: "4. Data Security",
    color: "#1E40AF",
    bg: "#DBEAFE",
    content: [
      "Encryption: All data transmitted between your device and our servers is encrypted using industry-standard SSL/TLS protocols. Payment information is processed through PCI-DSS compliant gateways.",
      "Access Controls: We implement strict role-based access controls so that only authorised personnel can access sensitive client data, and only when necessary to perform their responsibilities.",
      "Regular Audits: Our security practices are regularly reviewed. We conduct vulnerability assessments to proactively identify and fix potential weaknesses in our systems.",
      "While we take every reasonable precaution to protect your data, no system can be guaranteed 100% secure. In the event of a data breach, we will notify you as required by applicable law.",
    ],
  },
  {
    id: "cookies",
    icon: <Cookie className="w-6 h-6" />,
    title: "5. Cookies & Tracking",
    color: "#BE123C",
    bg: "#FFE4E6",
    content: [
      "What Are Cookies: Cookies are small text files stored on your device that help us remember your preferences, keep you logged in, and understand how you use our website.",
      "Types We Use: We use essential cookies (required for the site to function), analytics cookies (to understand usage patterns), and preference cookies (to remember your settings).",
      "Third-Party Cookies: Some features may use third-party cookies from providers like Google Analytics. These parties have their own privacy policies governing how they use this data.",
      "Managing Cookies: You can control or disable cookies through your browser settings. However, disabling essential cookies may affect certain features of our website.",
    ],
  },
  {
    id: "your-rights",
    icon: <UserCheck className="w-6 h-6" />,
    title: "6. Your Rights",
    color: "#065F46",
    bg: "#D1FAE5",
    content: [
      "Access & Portability: You have the right to request a copy of all personal data we hold about you. Submit a request through our website or email us at hello@s2urbangaze.com.",
      "Correction & Deletion: If any of your information is inaccurate or you wish to have your data deleted, contact our support team. We will process verified requests within 30 days.",
      "Opt-Out of Marketing: You may unsubscribe from promotional emails at any time by clicking 'Unsubscribe' in any marketing email or by contacting us directly.",
      "Withdraw Consent: Where we process data based on your consent (e.g., location access, marketing), you may withdraw consent at any time without affecting prior processing.",
    ],
  },
  {
    id: "data-retention",
    icon: <Clock className="w-6 h-6" />,
    title: "7. Data Retention",
    color: "#7C3AED",
    bg: "#EDE9FE",
    content: [
      "We retain your personal data only for as long as necessary to fulfil the purposes for which it was collected, including legal, accounting, and reporting requirements.",
      "Project and transaction records are typically retained for 7 years to comply with Indian tax and financial regulations. Account data is deleted within 90 days of account closure upon request.",
      "Anonymised and aggregated data (which cannot identify you) may be retained indefinitely for research and analytical purposes to improve our services.",
    ],
  },
  {
    id: "children",
    icon: <Baby className="w-6 h-6" />,
    title: "8. Children's Privacy",
    color: "#0F766E",
    bg: "#CCFBF1",
    content: [
      "S2 Urban Gaze is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us immediately.",
      "If we discover that we have collected personal information from a child without parental consent, we will take steps to delete that information from our servers as quickly as possible.",
      "Parents and guardians with concerns about their child's interaction with our platform are encouraged to contact our team at hello@s2urbangaze.com for assistance.",
    ],
  },
  {
    id: "contact-updates",
    icon: <Mail className="w-6 h-6" />,
    title: "9. Contact & Updates",
    color: "#B45309",
    bg: "#FEF3C7",
    content: [
      "If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact our team at hello@s2urbangaze.com. We aim to respond within 48 hours.",
      "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of significant changes via email at least 7 days before they take effect.",
      "This Privacy Policy is governed by the laws of India, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023. By using our services, you consent to its terms.",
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
            transition: "transform .3s",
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

/* ─────────────── PRIVACY POLICY ─────────────── */
export default function PrivacyPolicy() {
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
          padding:6px 16px; font-size:.73rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#fff;
        }
        .brand-dot-dark { width:7px; height:7px; border-radius:50%; background:#C4B5FD; box-shadow:0 0 6px #A78BFA; }

        .sec-label {
          display:inline-flex; align-items:center; gap:6px;
          background:#F5F3FF; color:#6D28D9;
          border:1.5px solid #DDD6FE; border-radius:9999px;
          padding:6px 16px; font-size:.73rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase;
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
        .toc-dot {
          width:8px; height:8px; border-radius:50%; flex-shrink:0;
        }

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
                <Shield className="w-10 h-10 text-white" />
              </div>
            </div>

            <h1
              className="text-5xl md:text-6xl font-black text-white leading-tight mb-5 fu2"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              Privacy{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(to right,#E9D5FF,#C4B5FD)",
                }}
              >
                Policy
              </span>
            </h1>

            <p className="text-purple-200 text-lg leading-relaxed max-w-xl mx-auto mb-6 fu3">
              At S2 Urban Gaze, we are committed to protecting your personal
              information. This policy explains what data we collect, how we use
              it, and the choices you have.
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
                    <Shield className="w-4 h-4" />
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
                        Privacy Questions?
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
                      href="mailto:hello@s2urbangaze.com"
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
                    , your privacy is as important to us as delivering
                    exceptional design. This policy explains what data we
                    collect, how we use it, and the choices available to you. By
                    using our website or engaging our services, you agree to the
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
                    Questions about this policy? Email us at{" "}
                    <a
                      href="mailto:hello@s2urbangaze.com"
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
