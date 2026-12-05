import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-col footer-brand-col">
            <motion.a
              href="#home"
              className="footer-brand"
              whileHover={{ y: -2 }}
              aria-label="Back to home"
            >
              <span className="footer-brand-mark">A</span>
              <span>
                Arpita<span className="footer-brand-accent">.</span>
              </span>
            </motion.a>

            <p className="footer-tagline">
              Turning data into insights and ideas into impact. AI, data and
              backend development, built step by step.
            </p>

            <span className="footer-status">
              <span className="footer-status-dot" />
              Open to opportunities
            </span>
          </div>

          {/* Explore */}
          <nav className="footer-col" aria-label="Footer navigation">
            <h4>Explore</h4>
            <div className="footer-nav">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Arpita Tandon. All rights reserved.
          </p>
          <p className="footer-built">
            Built with React, Tailwind CSS &amp; Framer Motion
          </p>
          <a className="footer-back-top" href="#home" aria-label="Back to top">
            Back to top <span aria-hidden="true"><ArrowUp size={16} /></span>
          </a>
        </div>
      </div>

      <style>{`
        .portfolio-footer {
          position: relative;
          width: 100%;
          box-sizing: border-box;
          padding: 3.5rem 1.5rem 1.5rem;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(0,245,212,0.06), transparent 65%),
            #05080a;
          color: #e5e7eb;
          overflow: hidden;
        }
        .portfolio-footer *, .portfolio-footer *::before, .portfolio-footer *::after { box-sizing: border-box; }
        .portfolio-footer::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #00F5D4, #8b5cf6, transparent);
          opacity: 0.6;
        }

        .footer-container { width: 100%; max-width: 1100px; margin: 0 auto; }

        .footer-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
          gap: clamp(1.75rem, 4vw, 3.5rem);
        }
        .footer-col { min-width: 0; }
        .footer-col h4 {
          margin: 0 0 1.1rem;
          color: #fff;
          font-family: monospace;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .footer-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          color: #f9fafb;
          font-size: 1.45rem;
          font-weight: 800;
          text-decoration: none;
          letter-spacing: -0.5px;
        }
        .footer-brand-mark {
          display: grid;
          place-items: center;
          width: 2.25rem;
          height: 2.25rem;
          border-radius: 0.65rem;
          color: #05080a;
          background: linear-gradient(135deg, #00f5d4, #8b5cf6);
          font-size: 1.2rem;
          box-shadow: 0 0 20px rgba(0,245,212,0.15);
        }
        .footer-brand-accent { color: #00f5d4; }

        .footer-tagline {
          max-width: 24rem;
          margin: 1rem 0 1.2rem;
          color: #9ca3af;
          font-size: 0.9rem;
          line-height: 1.75;
        }
        .footer-status {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.4rem 0.85rem;
          color: #d1fae5;
          font-size: 0.78rem;
          font-weight: 600;
          border: 1px solid rgba(0,245,212,0.3);
          border-radius: 9999px;
          background: rgba(0,245,212,0.06);
        }
        .footer-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #00f5d4;
          box-shadow: 0 0 10px #00f5d4;
          animation: footer-pulse 1.8s ease-in-out infinite;
        }
        @keyframes footer-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }

        .footer-nav {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.7rem 1.25rem;
        }
        .footer-nav a {
          color: #9ca3af;
          font-size: 0.9rem;
          text-decoration: none;
          transition: color 0.25s ease, transform 0.25s ease;
        }
        .footer-nav a:hover { color: #00f5d4; transform: translateX(3px); }

        .footer-divider {
          width: 100%;
          height: 1px;
          margin: 2.25rem 0 1.25rem;
          background: linear-gradient(90deg, transparent, rgba(0,245,212,0.22), transparent);
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .footer-bottom p {
          margin: 0;
          color: #6b7280;
          font-family: monospace;
          font-size: 0.74rem;
          line-height: 1.7;
        }
        .footer-built { text-align: center; }
        .footer-back-top {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          flex-shrink: 0;
          padding: 0.45rem 0.9rem;
          color: #9ca3af;
          font-family: monospace;
          font-size: 0.78rem;
          text-decoration: none;
          border: 1px solid rgba(0,245,212,0.2);
          border-radius: 9999px;
          transition: color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
        }
        .footer-back-top span { display: inline-flex; color: #00f5d4; }
        .footer-back-top:hover { color: #00f5d4; border-color: rgba(0,245,212,0.55); transform: translateY(-2px); }

        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: minmax(0, 1fr); }
        }
        @media (max-width: 600px) {
          .portfolio-footer { padding: 2.75rem 1.1rem 1.25rem; }
          .footer-grid { grid-template-columns: minmax(0, 1fr); }
          .footer-bottom { flex-direction: column; text-align: center; gap: 0.8rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .footer-status-dot { animation: none; }
          .footer-nav a, .footer-back-top { transition: none; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;