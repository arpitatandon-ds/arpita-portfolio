import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const menuItems = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Certifications",
  "Achievements",
  "Contact",
];
const ids = menuItems.map((item) => item.toLowerCase());

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // Thin progress bar showing how far down the page you are
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  const closeMenu = () => setMenuOpen(false);

  // Highlight the link of the section that is in the middle of the screen
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Navbar gets a little more compact once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      {/* scroll progress */}
      <motion.div className="nav-progress" style={{ scaleX: progress }} />

      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`navbar-glass ${scrolled ? "is-scrolled" : ""}`}
        aria-label="Main navigation"
      >
        {/* LOGO */}
        <a href="#home" onClick={closeMenu} aria-label="Arpita Tandon Home" className="nav-logo">
          AT<span className="nav-logo-dot" />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="navbar-menu">
          {menuItems.map((item) => {
            const id = item.toLowerCase();
            return (
              <a
                key={item}
                href={`#${id}`}
                onClick={closeMenu}
                className={`nav-link ${active === id ? "is-active" : ""}`}
                aria-current={active === id ? "true" : undefined}
              >
                {item}
              </a>
            );
          })}
        </div>

        {/* DESKTOP CTA */}
        <a href="#contact" className="navbar-cta" onClick={closeMenu}>
          Let's Talk <ArrowUpRight size={16} />
        </a>

        {/* HAMBURGER BUTTON */}
        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* MOBILE MENU: outside the navbar */}
      {menuOpen && (
        <>
          <div className="mobile-backdrop" onClick={closeMenu} aria-hidden="true" />
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {menuItems.map((item, index) => {
              const id = item.toLowerCase();
              return (
                <motion.a
                  key={item}
                  href={`#${id}`}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.025 }}
                  className={`mobile-link ${active === id ? "is-active" : ""}`}
                >
                  {item}
                  <ArrowUpRight size={16} color="#00F5D4" />
                </motion.a>
              );
            })}

            <a href="#contact" onClick={closeMenu} className="mobile-talk">
              Let's Talk <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </>
      )}

      <style>{`
        html { scroll-behavior: smooth; }
        section[id] { scroll-margin-top: 5.5rem; }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }

        .nav-progress {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          z-index: 1100;
          transform-origin: 0 50%;
          background: linear-gradient(90deg, #00F5D4, #8b5cf6);
          box-shadow: 0 0 10px rgba(0,245,212,0.5);
          pointer-events: none;
        }

        .navbar-glass {
          position: fixed;
          top: 1rem;
          left: 0;
          right: 0;
          margin: 0 auto;
          z-index: 1000;
          width: calc(100% - 2rem);
          max-width: 1200px;
          box-sizing: border-box;
          padding: 0.7rem 1.25rem;
          border-radius: 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          background: rgba(8, 15, 15, 0.9);
          border: 1px solid rgba(0, 245, 212, 0.18);
          transition: padding 0.3s ease, top 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .navbar-glass.is-scrolled {
          top: 0.6rem;
          padding: 0.45rem 1.1rem;
          border-color: rgba(0, 245, 212, 0.3);
          box-shadow: 0 10px 34px rgba(0, 0, 0, 0.45), 0 0 22px rgba(0, 245, 212, 0.08);
        }

        .nav-logo {
          position: relative;
          flex-shrink: 0;
          font-size: 1.7rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-decoration: none;
          background: linear-gradient(90deg, #00F5D4 0%, #8b5cf6 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .nav-logo-dot {
          display: inline-block;
          width: 6px;
          height: 6px;
          margin-left: 3px;
          border-radius: 50%;
          background: #00F5D4;
          box-shadow: 0 0 10px #00F5D4;
          animation: nav-pulse 2s ease-in-out infinite;
        }
        @keyframes nav-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }

        .navbar-menu {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.15rem;
          flex: 1;
          min-width: 0;
          font-size: clamp(0.7rem, 0.85vw, 0.88rem);
        }
        .nav-link {
          position: relative;
          padding: 0.45rem 0.7rem;
          color: #d1d5db;
          text-decoration: none;
          white-space: nowrap;
          border-radius: 9999px;
          transition: color 0.25s ease, background 0.25s ease;
        }
        .nav-link:hover { color: #00F5D4; }
        .nav-link.is-active {
          color: #00F5D4;
          background: rgba(0, 245, 212, 0.1);
          box-shadow: inset 0 0 0 1px rgba(0, 245, 212, 0.25);
        }

        .navbar-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          flex-shrink: 0;
          padding: 0.65rem 1.1rem;
          border: none;
          border-radius: 9999px;
          background: linear-gradient(90deg, #00F5D4 0%, #8b5cf6 100%);
          color: #05080a;
          font-weight: 700;
          font-size: 0.9rem;
          white-space: nowrap;
          text-decoration: none;
          box-sizing: border-box;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .navbar-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 18px rgba(0, 245, 212, 0.3);
        }

        .navbar-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border: 1px solid rgba(0, 245, 212, 0.3);
          border-radius: 12px;
          background: rgba(0, 245, 212, 0.08);
          color: #00F5D4;
          cursor: pointer;
          position: relative;
          z-index: 1002;
        }

        .mobile-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(0, 0, 0, 0.5);
        }
        .mobile-menu {
          position: fixed;
          top: 5.5rem;
          left: 0;
          right: 0;
          margin: 0 auto;
          width: calc(100% - 2rem);
          max-width: 1200px;
          max-height: calc(100vh - 7rem);
          overflow-y: auto;
          padding: 1rem;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          border-radius: 1.25rem;
          background: rgba(5, 12, 13, 0.99);
          border: 1px solid rgba(0, 245, 212, 0.25);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
          z-index: 1001;
        }
        .mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.85rem 0.6rem;
          color: #d1d5db;
          text-decoration: none;
          border-bottom: 1px solid rgba(0, 245, 212, 0.1);
          border-radius: 0.6rem;
        }
        .mobile-link.is-active { color: #00F5D4; background: rgba(0, 245, 212, 0.07); }
        .mobile-link:hover { color: #00F5D4; }
        .mobile-menu .mobile-talk {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          margin-top: 0.7rem;
          padding: 0.8rem 1rem;
          border: none;
          border-radius: 9999px;
          background: linear-gradient(90deg, #00F5D4, #8b5cf6);
          color: #05080a;
          font-weight: 700;
          text-decoration: none;
        }

        @media (max-width: 1100px) {
          .navbar-menu, .navbar-cta { display: none !important; }
          .navbar-toggle { display: inline-flex !important; }
        }
        @media (max-width: 480px) {
          .navbar-glass {
            top: 0.75rem;
            width: calc(100% - 1.25rem);
            padding: 0.6rem 0.9rem;
            border-radius: 1.2rem;
          }
          .navbar-glass.is-scrolled { top: 0.5rem; padding: 0.45rem 0.9rem; }
          .mobile-menu {
            top: 4.8rem;
            width: calc(100% - 1.25rem);
            padding: 0.8rem;
            border-radius: 1.2rem;
            max-height: calc(100vh - 6rem);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .navbar-cta, .navbar-glass, .nav-link { transition: none; }
          .nav-logo-dot { animation: none; }
        }
      `}</style>
    </>
  );
};

export default Navbar;