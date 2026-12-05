import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/*
  Opening animation (inspired by a "name reveal" reel):

    1. a glowing dot appears
    2. a bar drops onto it -> "!"
    3. the "!" tips over and shoots the letters out, spinning
    4. the "!" swings back up and becomes the "I" of the name
    5. the name morphs into PORTFOLIO, then the site is revealed

  The name must contain an "I" (ARPITA does) - that letter is built from the
  dot + bar. Click anywhere (or Skip) to jump into the site.
*/

const NAME = "ARPITA";
const TARGET = "PORTFOLIO";
const SUBTITLE = "AI Developer · Data Analyst";

const I_INDEX = NAME.indexOf("I");
// letters that shoot out to the left / right of the "!"
const LEFT = NAME.split("").map((_, i) => i).filter((i) => i < I_INDEX);
const RIGHT = NAME.split("").map((_, i) => i).filter((i) => i > I_INDEX);

// Glyph metrics (fractions of the font size) for Inter ExtraBold, line-height 1
const CAP_TOP = 0.137;
const BASELINE = 0.864;
const STEM_W = 0.17;
const DOT = 0.17;

// Left-to-right replacement: ARPITA -> PRPITA -> POPITA ... -> PORTFOLIO
const morphed = (k) => TARGET.slice(0, k) + NAME.slice(k);

const Intro = ({ onReveal, onDone }) => {
  // build: dot -> bar -> tilt -> left letters -> right letters -> merge
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState("build"); // build | morph | subtitle | exit
  const [morphStep, setMorphStep] = useState(0);
  const [geom, setGeom] = useState(null);
  const wordRef = useRef(null);
  const letterRefs = useRef([]);
  const timers = useRef([]);
  const finished = useRef(false);

  // Measure where every letter sits so the "!" and the flying letters line up.
  useLayoutEffect(() => {
    const measure = () => {
      const word = wordRef.current;
      const iEl = letterRefs.current[I_INDEX];
      if (!word || !iEl) return;
      const fs = parseFloat(getComputedStyle(word).fontSize);
      const centre = (el) => el.offsetLeft + el.offsetWidth / 2;
      const pivotX = centre(iEl);
      setGeom({
        fs,
        pivotX,
        dx: letterRefs.current.map((el) => (el ? pivotX - centre(el) : 0)),
      });
    };
    measure();
    document.fonts?.ready?.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const exit = () => {
    if (finished.current) return;
    finished.current = true;
    timers.current.forEach(clearTimeout);
    setPhase("exit");
    onReveal();
    timers.current = [setTimeout(onDone, 750)];
  };

  useEffect(() => {
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    at(600, () => setStep(1)); // bar drops
    at(1050, () => setStep(2)); // "!" tips over
    at(1300, () => setStep(3)); // left letters shoot out
    at(1800, () => setStep(4)); // swings back, right letters shoot out
    at(2350, () => setStep(5)); // merges into the "I"
    at(2850, () => setPhase("morph"));
    for (let k = 1; k <= TARGET.length; k += 1) {
      at(2950 + k * 85, () => setMorphStep(k));
    }
    at(3800, () => setPhase("subtitle"));
    at(4750, exit);

    const lock = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      timers.current.forEach(clearTimeout);
      document.documentElement.style.overflow = lock;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const building = phase === "build";
  const g = geom;
  const fs = g?.fs ?? 100;

  // "!" geometry
  const barW = STEM_W * fs;
  const barTop = CAP_TOP * fs;
  const stemH = (BASELINE - CAP_TOP) * fs;
  const barH1 = 0.55 * fs;
  const dotD = DOT * fs;
  const dotTop = barTop + barH1 + 0.09 * fs;
  const dotCy = dotTop + dotD / 2;

  const barAnimate = (() => {
    if (step < 1) return { opacity: 0, y: -fs * 0.9, rotate: 0, height: barH1 };
    if (step === 1) return { opacity: 1, y: 0, rotate: 0, height: barH1 };
    if (step === 2 || step === 3) return { opacity: 1, y: 0, rotate: -62, height: barH1 };
    if (step === 4) return { opacity: 1, y: 0, rotate: 0, height: barH1 };
    return { opacity: 0, y: 0, rotate: 0, height: stemH };
  })();
  const barTransition =
    step === 1
      ? { duration: 0.35, ease: [0.5, 0, 0.9, 0.4] }
      : step === 2
      ? { duration: 0.45, ease: "easeInOut" }
      : step === 4
      ? { type: "spring", stiffness: 160, damping: 12 }
      : step === 5
      ? { height: { duration: 0.3 }, opacity: { duration: 0.3, delay: 0.15 } }
      : { duration: 0.2 };

  const letterVariant = (i) => {
    const left = i < I_INDEX;
    const order = left ? LEFT.indexOf(i) : RIGHT.indexOf(i);
    const launched = left ? step >= 3 : step >= 4;
    const dx = g?.dx[i] ?? 0;
    return {
      animate: launched
        ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" }
        : {
            opacity: 0,
            x: dx,
            y: 0,
            rotate: (left ? -1 : 1) * (240 + order * 50),
            scale: 0.25,
            filter: "blur(10px)",
          },
      transition: launched
        ? {
            duration: 0.7,
            delay: order * 0.13,
            ease: [0.16, 1, 0.3, 1],
            opacity: { duration: 0.2, delay: order * 0.13 },
          }
        : { duration: 0 },
    };
  };

  return (
    <motion.div
      className="intro"
      initial={{ opacity: 1 }}
      animate={{
        opacity: phase === "exit" ? 0 : 1,
        scale: phase === "exit" ? 1.06 : 1,
      }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      onClick={exit}
      role="presentation"
    >
      <div className="intro-glow" />

      <div className="intro-stage">
        {building && (
          <div
            ref={wordRef}
            className="intro-word intro-word-build"
            aria-label={NAME}
            style={{ visibility: g ? "visible" : "hidden" }}
          >
            {NAME.split("").map((letter, i) => {
              if (i === I_INDEX) {
                return (
                  <motion.span
                    key={i}
                    ref={(el) => (letterRefs.current[i] = el)}
                    className="intro-letter"
                    initial={false}
                    animate={{ opacity: step >= 5 ? 1 : 0 }}
                    transition={{ duration: 0.25, delay: step >= 5 ? 0.2 : 0 }}
                  >
                    {letter}
                  </motion.span>
                );
              }
              const v = letterVariant(i);
              return (
                <motion.span
                  key={i}
                  ref={(el) => (letterRefs.current[i] = el)}
                  className="intro-letter"
                  initial={false}
                  animate={v.animate}
                  transition={v.transition}
                >
                  {letter}
                </motion.span>
              );
            })}

            {/* the "!" : dot + bar, drawn over the (invisible) "I" slot */}
            {g && (
              <>
                <motion.span
                  className="intro-flash"
                  style={{
                    left: g.pivotX - fs * 0.6,
                    top: dotCy - fs * 0.6,
                    width: fs * 1.2,
                    height: fs * 1.2,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={
                    step >= 1
                      ? { opacity: [0, 0.8, 0], scale: [0.2, 1, 1.6] }
                      : { opacity: 0, scale: 0 }
                  }
                  transition={{ duration: 0.7, delay: step === 1 ? 0.3 : 0 }}
                />
                <motion.span
                  className="intro-bar"
                  style={{
                    left: g.pivotX - barW / 2,
                    top: barTop,
                    width: barW,
                    transformOrigin: `50% ${dotCy - barTop}px`,
                  }}
                  initial={false}
                  animate={barAnimate}
                  transition={barTransition}
                />
                <motion.span
                  className="intro-dot"
                  style={{
                    left: g.pivotX - dotD / 2,
                    top: dotTop,
                    width: dotD,
                    height: dotD,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={
                    step >= 5
                      ? { scale: 0.3, opacity: 0, y: -0.1 * fs }
                      : { scale: [0, 1.4, 1], opacity: 1, y: 0 }
                  }
                  transition={{ duration: step >= 5 ? 0.3 : 0.6, ease: "easeOut" }}
                />
              </>
            )}
          </div>
        )}

        {/* name morphs into PORTFOLIO */}
        {!building && (
          <div className="intro-word intro-word-static" aria-label={TARGET}>
            {morphed(morphStep)}
          </div>
        )}

        <motion.p
          className="intro-subtitle"
          initial={{ opacity: 0, y: 8 }}
          animate={{
            opacity: phase === "subtitle" || phase === "exit" ? 1 : 0,
            y: phase === "subtitle" || phase === "exit" ? 0 : 8,
          }}
          transition={{ duration: 0.5 }}
        >
          {SUBTITLE}
        </motion.p>
      </div>

      <button
        type="button"
        className="intro-skip"
        onClick={(e) => {
          e.stopPropagation();
          exit();
        }}
      >
        Skip
      </button>

      <style>{`
        .intro {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #05080a;
          cursor: pointer;
          overflow: hidden;
        }
        .intro-glow {
          position: absolute;
          width: min(90vw, 760px);
          height: min(90vw, 760px);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,245,212,0.16), transparent 62%);
          pointer-events: none;
        }
        .intro-stage {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 9rem;
          padding: 0 1rem;
        }
        .intro-word {
          position: relative;
          display: flex;
          justify-content: center;
          color: #fff;
          font-family: Inter, system-ui, sans-serif;
          font-size: clamp(2.6rem, 11vw, 7rem);
          font-weight: 800;
          letter-spacing: 0.04em;
          line-height: 1;
          white-space: nowrap;
        }
        .intro-word-build { filter: drop-shadow(0 0 22px rgba(0,245,212,0.35)); }
        .intro-word-static {
          background: linear-gradient(110deg, #ffffff 0%, #7fe9da 38%, #ffffff 50%, #7fe9da 62%, #ffffff 100%);
          background-size: 260% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 22px rgba(0,245,212,0.35));
          animation: intro-shine 1.2s ease-out 0.1s 1 both;
        }
        @keyframes intro-shine {
          from { background-position: 100% 0; }
          to   { background-position: 0% 0; }
        }
        .intro-letter {
          display: inline-block;
          background: linear-gradient(180deg, #ffffff 30%, #7fe9da 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .intro-bar {
          position: absolute;
          border-radius: 2px;
          background: linear-gradient(180deg, #ffffff, #bff7ee);
          box-shadow: 0 0 18px 3px rgba(0,245,212,0.45);
          pointer-events: none;
        }
        .intro-dot {
          position: absolute;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 20px 6px rgba(0,245,212,0.55), 0 0 60px 18px rgba(0,245,212,0.25);
          pointer-events: none;
        }
        .intro-flash {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,245,212,0.55), transparent 65%);
          pointer-events: none;
        }
        .intro-subtitle {
          position: absolute;
          bottom: -2.2rem;
          margin: 0;
          color: #00f5d4;
          font-family: monospace;
          font-size: clamp(0.68rem, 2.4vw, 0.85rem);
          letter-spacing: 0.3em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .intro-skip {
          position: absolute;
          right: 1.25rem;
          bottom: 1.25rem;
          padding: 0.4rem 0.9rem;
          color: #9ca3af;
          font-family: monospace;
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border: 1px solid rgba(0,245,212,0.2);
          border-radius: 9999px;
          background: rgba(11,21,20,0.6);
          cursor: pointer;
        }
        .intro-skip:hover { color: #00f5d4; border-color: rgba(0,245,212,0.5); }
      `}</style>
    </motion.div>
  );
};

export default Intro;
