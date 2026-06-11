import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaLock,
  FaFileAlt,
  FaUndoAlt,
  FaHome,
  FaInfoCircle,
  FaEnvelope,
  FaHeart,
  FaPhone,
} from "react-icons/fa";
import { HiHome, HiCollection, HiSparkles, HiBell } from "react-icons/hi";

export default function Footer() {
  const socialLinks = [
    {
      icon: <FaFacebook />,
      name: "Facebook",
      bg: "#1877f2",
    },
    {
      icon: <FaInstagram />,
      name: "Instagram",
      bg: "linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)",
    },
    {
      icon: <FaWhatsapp />,
      name: "WhatsApp",
      bg: "#25d366",
    },
  ];

  const featurePills = [
    { icon: <HiHome />, label: "Residential" },
    { icon: <HiCollection />, label: "Commercial" },
    { icon: <HiSparkles />, label: "3D Design" },
    { icon: <HiBell />, label: "Turnkey" },
  ];

  const quickLinks = [
    { to: "/privacy", label: "Privacy Policy", icon: <FaLock /> },
    { to: "/terms", label: "Terms & Conditions", icon: <FaFileAlt /> },
    // { to: "/refund", label: "Refund & Return Policy", icon: <FaUndoAlt /> },
  ];

  const exploreLinks = [
    { to: "/", label: "Home", icon: <FaHome /> },
    { to: "/services", label: "Services", icon: <HiCollection /> },
    { to: "/about", label: "About Us", icon: <FaInfoCircle /> },
    { to: "/contact", label: "Contact Us", icon: <FaEnvelope /> },
  ];

  const services = [
    "Residential Design",
    "Commercial Spaces",
    "Modular Kitchens",
    "Wardrobe Design",
    "False Ceiling",
    "Turnkey Execution",
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;600;700&display=swap');

        .s2-footer {
          background: linear-gradient(160deg, #1a0533 0%, #2d0f5c 50%, #1a0533 100%);
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .s2-footer::before {
          content: '';
          position: absolute;
          top: -80px; left: -80px;
          width: 320px; height: 320px;
          background: radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .s2-footer::after {
          content: '';
          position: absolute;
          bottom: -60px; right: -60px;
          width: 280px; height: 280px;
          background: radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .footer-brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #fff 0%, #C4B5FD 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-badge-pill {
          background: rgba(124,58,237,0.25);
          border: 1px solid rgba(196,181,253,0.3);
          border-radius: 9999px;
          padding: 5px 14px;
          font-size: 0.75rem;
          font-weight: 600;
          color: #DDD6FE;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: background 0.2s;
        }
        .footer-badge-pill:hover {
          background: rgba(124,58,237,0.4);
        }

        .footer-heading {
          font-weight: 700;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #C4B5FD;
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .footer-heading::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(196,181,253,0.2);
        }

        .footer-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.86rem;
          color: #C4B5FD;
          text-decoration: none;
          padding: 4px 0;
          transition: color 0.2s, transform 0.2s;
          font-weight: 500;
        }
        .footer-link:hover {
          color: #fff;
          transform: translateX(5px);
        }
        .footer-link svg {
          font-size: 12px;
          opacity: 0.7;
          flex-shrink: 0;
        }

        .footer-service-tag {
          display: inline-block;
          background: rgba(124,58,237,0.2);
          border: 1px solid rgba(196,181,253,0.2);
          border-radius: 8px;
          padding: 5px 12px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #DDD6FE;
          transition: background 0.2s, border-color 0.2s;
        }
        .footer-service-tag:hover {
          background: rgba(124,58,237,0.38);
          border-color: rgba(196,181,253,0.45);
          color: #fff;
        }

        .social-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 15px;
          transition: transform 0.25s, box-shadow 0.25s;
          border: none;
          cursor: pointer;
        }
        .social-btn:hover {
          transform: translateY(-4px) scale(1.08);
          box-shadow: 0 8px 20px rgba(0,0,0,0.3);
        }

        .footer-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(196,181,253,0.25), transparent);
        }

        .footer-contact-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.84rem;
          color: #C4B5FD;
          padding: 5px 0;
          font-weight: 500;
        }
        .footer-contact-row svg { opacity: 0.7; flex-shrink: 0; }

        .footer-bottom-bar {
          font-size: 0.8rem;
          color: rgba(196,181,253,0.6);
        }
        .footer-bottom-bar a:hover { color: #fff; }

        .footer-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: rgba(196,181,253,0.4);
          flex-shrink: 0;
        }
      `}</style>

      <footer
        className="s2-footer text-white pt-14 pb-6 mt-10"
        style={{ position: "relative" }}
      >
        <div
          className="max-w-7xl mx-auto px-6"
          style={{ position: "relative", zIndex: 1 }}
        >
          {/* ── Brand Header ── */}
          <div className="text-center mb-12">
            <div className="footer-brand-name mb-1">S2 Urban Gaze Interior</div>
            <p
              style={{
                color: "#A78BFA",
                fontSize: "0.85rem",
                fontWeight: 500,
                marginBottom: 14,
              }}
            >
              Crafting spaces that tell your story — since 2013
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {featurePills.map(({ icon, label }) => (
                <span key={label} className="footer-badge-pill">
                  {icon} {label}
                </span>
              ))}
            </div>
          </div>

          {/* ── Grid ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* About */}
            <div>
              <div className="footer-heading">About Us</div>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#C4B5FD",
                  lineHeight: 1.75,
                  fontWeight: 400,
                }}
              >
                S2 Urban Gaze Interior is a premium design & execution studio
                delivering elegant, functional spaces across residential and
                commercial projects.
              </p>
              <div className="flex gap-2 mt-5">
                {socialLinks.map(({ icon, name, bg }) => (
                  <button
                    key={name}
                    className="social-btn"
                    style={{ background: bg }}
                    aria-label={name}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <div className="footer-heading">Services</div>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <span key={s} className="footer-service-tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Links + Explore */}
            <div>
              <div className="footer-heading">Quick Links</div>
              <ul style={{ marginBottom: 16 }}>
                {quickLinks.map(({ to, label, icon }) => (
                  <li key={to}>
                    <Link to={to} className="footer-link">
                      {icon} {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="footer-heading" style={{ marginTop: 16 }}>
                Explore
              </div>
              <ul>
                {exploreLinks.map(({ to, label, icon }) => (
                  <li key={to}>
                    <Link to={to} className="footer-link">
                      {icon} {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <div className="footer-heading">Contact Us</div>
              <div className="footer-contact-row">
                <FaEnvelope /> <span>rajurana230@gmail.com</span>
              </div>
              <div className="footer-contact-row">
                <FaPhone /> <span>+91 6362886415</span>
              </div>
              <div
                className="footer-contact-row"
                style={{ alignItems: "flex-start" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  style={{ marginTop: 3, opacity: 0.7, flexShrink: 0 }}
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span>
                  2ND FLOOR, NO.203, PLATINUM CITY APARTMENT, HMT MAIN ROAD,
                  NEAR PEENYA METRO STATION, YASHWANTHAPURA, BENGALURU 560022
                  Phone Number: +91-6362886415 Email: RAJURANA230@GMAIL.COM
                </span>
              </div>

              {/* Book CTA */}
              <Link
                to="/contact"
                style={{
                  marginTop: 16,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "linear-gradient(135deg,#7C3AED,#6D28D9)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.84rem",
                  padding: "9px 18px",
                  borderRadius: 9999,
                  textDecoration: "none",
                  boxShadow: "0 4px 16px rgba(124,58,237,0.35)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(124,58,237,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 16px rgba(124,58,237,0.35)";
                }}
              >
                <FaPhone style={{ fontSize: 12 }} />
                Book Free Consultation
              </Link>
            </div>
          </div>

          {/* ── Divider ── */}
          <div className="footer-divider mb-5" />

          {/* ── Bottom Bar ── */}
          <div className="footer-bottom-bar flex flex-col items-center justify-center gap-2 text-center">
            <span
              style={{
                color: "#A78BFA",
                fontWeight: 700,
                fontSize: "0.85rem",
              }}
            >
              S2 Urban Gaze Interior
            </span>

            <div className="flex items-center gap-2 flex-wrap justify-center">
              <span>© 2024 All Rights Reserved</span>

              <div className="footer-dot" />

              <span className="flex items-center gap-1 justify-center">
                Made with{" "}
                <FaHeart
                  style={{
                    color: "#F472B6",
                    fontSize: 11,
                  }}
                />{" "}
                by{" "}
                <a
                  href="https://www.linkedin.com/in/swarnix-tech-solutions-43006b3a6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#C4B5FD",
                    textDecoration: "underline",
                  }}
                >
                  SwarnixTechSolutions
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
