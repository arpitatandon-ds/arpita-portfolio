import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";

// Floating "back to top" button. Shows up after a bit of scrolling and its
// ring fills up as you move down the page.
const BackToTop = () => {
  const [show, setShow] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.button
            type="button"
            className="back-to-top"
            onClick={goTop}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.6, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 16 }}
            transition={{ duration: 0.25 }}
            whileTap={{ scale: 0.92 }}
          >
            <svg className="back-to-top-ring" viewBox="0 0 48 48" aria-hidden="true">
              <circle className="back-to-top-track" cx="24" cy="24" r="21" />
              <motion.circle
                className="back-to-top-bar"
                cx="24"
                cy="24"
                r="21"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <style>{`
        .back-to-top {
          position: fixed;
          right: 1rem;
          bottom: 1.1rem;
          z-index: 900;
          display: grid;
          place-items: center;
          width: 50px;
          height: 50px;
          padding: 0;
          color: #00f5d4;
          border: none;
          border-radius: 50%;
          background: rgba(8, 15, 15, 0.94);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45), 0 0 18px rgba(0, 245, 212, 0.12);
          cursor: pointer;
        }
        .back-to-top svg { grid-area: 1 / 1; }
        .back-to-top-ring {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }
        .back-to-top-track, .back-to-top-bar {
          fill: none;
          stroke-width: 2.5;
        }
        .back-to-top-track { stroke: rgba(0, 245, 212, 0.18); }
        .back-to-top-bar { stroke: #00f5d4; stroke-linecap: round; }
        .back-to-top:hover { box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45), 0 0 24px rgba(0, 245, 212, 0.35); }
        @media (min-width: 768px) {
          .back-to-top { right: 1.75rem; bottom: 1.75rem; }
        }
      `}</style>
    </>
  );
};

export default BackToTop;
