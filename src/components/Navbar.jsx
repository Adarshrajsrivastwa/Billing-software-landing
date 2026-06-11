import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/image 1.png";

import {
  HiHome,
  HiCollection,
  HiInformationCircle,
  HiMail,
} from "react-icons/hi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700&display=swap');

        .s2-nav {
          font-family: 'DM Sans', sans-serif;
          background-color: white;
          transition: all 0.3s ease;
        }

        .s2-nav.scrolled-state {
          background-color: white;
          box-shadow: 0 4px 24px rgba(124,58,237,0.10);
        }

        .s2-brand {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
          text-decoration: none;
        }

        .s2-brand-main {
          font-size: 1.22rem;
          font-weight: 800;
          background: linear-gradient(135deg, #7C3AED, #5B21B6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -0.01em;
        }

        .s2-brand-sub {
          font-size: 0.65rem;
          font-weight: 700;
          color: #A78BFA;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .nav-link {
          color: #374151;
          font-weight: 600;
          font-size: 0.95rem;
          position: relative;
          transition: color 0.2s;
          text-decoration: none;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #7C3AED, #5B21B6);
          border-radius: 2px;
          transition: width 0.25s;
        }

        .nav-link:hover {
          color: #7C3AED;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .consult-btn {
          background: linear-gradient(135deg, #7C3AED, #6D28D9);
          color: #fff;
          font-weight: 700;
          border-radius: 9999px;
          padding: 9px 22px;
          font-size: 0.88rem;
          transition: all 0.2s ease;
          box-shadow: 0 4px 16px rgba(124,58,237,0.28);
          display: flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }

        .consult-btn:hover {
          background: linear-gradient(135deg, #6D28D9, #4C1D95);
          box-shadow: 0 6px 22px rgba(124,58,237,0.38);
          transform: translateY(-1px);
        }

        .mobile-menu {
          background-color: white;
          border-top: 1px solid #EDE9FE;
        }

        .mobile-link {
          color: #374151;
          font-weight: 600;
          width: 100%;
          padding: 12px 14px;
          border-radius: 10px;
          transition: background 0.2s, color 0.2s;
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-size: 0.95rem;
        }

        .mobile-link:hover {
          background: #F5F3FF;
          color: #7C3AED;
        }

        .hamburger-btn {
          color: #7C3AED;
          background: #F5F3FF;
          border: 1.5px solid #DDD6FE;
          border-radius: 10px;
          cursor: pointer;
          padding: 6px;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
          display: none;
        }

        .hamburger-btn:hover {
          background: #EDE9FE;
        }

        @media (max-width: 767px) {
          .hamburger-btn { display: flex; }
          .s2-desktop-nav { display: none !important; }
        }

        .nav-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7C3AED, #5B21B6);
          flex-shrink: 0;
        }
      `}</style>

      <header
        className={`s2-nav sticky top-0 z-50 ${scrolled ? "scrolled-state py-2" : "py-3"}`}
      >
        <div className="max-w-7xl mx-auto px-5 flex justify-between items-center">
          {/* ── Logo / Brand ── */}
          <Link to="/" onClick={() => setMenuOpen(false)} className="s2-brand">
            <span className="s2-brand-main">S2 Urban Gaze Interior</span>
            <span className="s2-brand-sub ml-12"> Design Studio</span>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav
            className="s2-desktop-nav"
            style={{ display: "flex", alignItems: "center", gap: "1.75rem" }}
          >
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/services" className="nav-link">
              Services
            </Link>
            <Link to="/about" className="nav-link">
              About Us
            </Link>
            <Link to="/contact" className="nav-link">
              Contact
            </Link>

            {/* ✅ Free Consultation — direct call to 6362886415 */}
            <a href="tel:6362886415" className="consult-btn">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Free Consultation
            </a>
          </nav>

          {/* ── Mobile Hamburger ── */}
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* ── Mobile Dropdown ── */}
        {menuOpen && (
          <div className="mobile-menu">
            <nav className="flex flex-col px-4 py-4 space-y-1">
              <Link
                to="/"
                className="mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                <HiHome size={20} style={{ color: "#7C3AED" }} /> Home
              </Link>
              <Link
                to="/services"
                className="mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                <HiCollection size={20} style={{ color: "#7C3AED" }} /> Services
              </Link>
              <Link
                to="/about"
                className="mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                <HiInformationCircle size={20} style={{ color: "#7C3AED" }} />{" "}
                About Us
              </Link>
              <Link
                to="/contact"
                className="mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                <HiMail size={20} style={{ color: "#7C3AED" }} /> Contact
              </Link>

              {/* ✅ Mobile — direct call to 6362886415 */}
              <a
                href="tel:6362886415"
                className="consult-btn mt-3 justify-center"
                onClick={() => setMenuOpen(false)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Free Consultation
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
