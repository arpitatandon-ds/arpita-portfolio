import { useEffect, useRef, useState } from "react";

/*
  Hero avatar: she waves hello when the page loads (src/assets/avatar/hello.mp4),
  then breathes / floats gently. Click or tap her to make her wave again.
*/

const CENTER = Object.values(
  import.meta.glob("../assets/avatar/h-0.webp", { eager: true, import: "default" })
)[0];

const HELLO = Object.values(
  import.meta.glob("../assets/avatar/hello.{mp4,webm}", {
    eager: true,
    import: "default",
  })
)[0];

const AvatarHero = () => {
  const videoRef = useRef(null);
  const timer = useRef(0);
  const [playing, setPlaying] = useState(
    () =>
      Boolean(HELLO) &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [fading, setFading] = useState(false);
  const [clicked, setClicked] = useState(false);

  // (Re)start the greeting whenever `playing` turns on.
  useEffect(() => {
    const video = videoRef.current;
    if (!playing || !video) return;
    video.currentTime = 0;
    video.play().catch(() => setPlaying(false));
  }, [playing]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const finish = () => {
    setFading(true);
    timer.current = setTimeout(() => setPlaying(false), 450);
  };

  const wave = () => {
    setClicked(true);
    if (!HELLO || playing) return;
    clearTimeout(timer.current);
    setFading(false);
    setPlaying(true);
  };

  return (
    <div className="avatar-wrap">
      <div className="avatar-glow" />

      <div
        className="avatar-card"
        onClick={wave}
        role="button"
        tabIndex={0}
        aria-label="Click to make Arpita's avatar wave hello"
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && wave()}
      >
        <span className="avatar-corner avatar-corner-tl" />
        <span className="avatar-corner avatar-corner-tr" />
        <span className="avatar-corner avatar-corner-bl" />
        <span className="avatar-corner avatar-corner-br" />

        <div className="avatar-stage">
          <img
            className="avatar-frame avatar-breathe"
            src={CENTER}
            alt="Animated 3D avatar of Arpita Tandon at her laptop"
            draggable="false"
            decoding="async"
          />

          {playing && (
            <video
              ref={videoRef}
              className={`avatar-hello ${fading ? "avatar-hello-out" : ""}`}
              src={HELLO}
              muted
              playsInline
              autoPlay
              preload="auto"
              aria-hidden="true"
              onEnded={finish}
              onError={() => setPlaying(false)}
            />
          )}
        </div>

        <div className="avatar-status">
          <span className="avatar-status-dot" />
          Open to opportunities
        </div>
      </div>

      <p className={`avatar-hint ${clicked ? "avatar-hint-hidden" : ""}`}>
        Click me to say hi 👋
      </p>

      <style>{`
        .avatar-wrap {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        .avatar-glow {
          position: absolute;
          z-index: -1;
          inset: 8% 6%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,245,212,0.5), transparent 70%);
          opacity: 0.35;
          pointer-events: none;
        }

        .avatar-card {
          position: relative;
          width: 100%;
          padding: 10px;
          box-sizing: border-box;
          border: 1px solid rgba(0,245,212,0.35);
          border-radius: 28px;
          background: rgba(11,21,20,0.7);
          box-shadow:
            0 0 40px rgba(0,245,212,0.18),
            inset 0 0 24px rgba(0,245,212,0.08);
          transform-style: preserve-3d;
          cursor: pointer;
          user-select: none;
          -webkit-user-select: none;
          animation: avatar-float 6s ease-in-out infinite;
        }
        .avatar-card:focus-visible { outline: 2px solid #00f5d4; outline-offset: 4px; }

        @keyframes avatar-float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-7px); }
        }

        .avatar-breathe {
          transform-origin: 50% 100%;
          animation: avatar-breathe 4s ease-in-out infinite;
        }
        @keyframes avatar-breathe {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.014); }
        }
        @media (prefers-reduced-motion: reduce) {
          .avatar-card, .avatar-breathe { animation: none; }
        }

        .avatar-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 960 / 874;
          overflow: hidden;
          border-radius: 20px;
          background: #2b5460;
        }

        .avatar-frame {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
        }

        .avatar-hello {
          position: absolute;
          inset: 0;
          z-index: 1;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          pointer-events: none;
          transition: opacity 0.45s ease;
        }
        .avatar-hello-out { opacity: 0; }

        .avatar-corner {
          position: absolute;
          z-index: 2;
          width: 18px;
          height: 18px;
          border-color: #00f5d4;
          border-style: solid;
          border-width: 0;
          pointer-events: none;
        }
        .avatar-corner-tl { top: -6px; left: -6px; border-top-width: 2px; border-left-width: 2px; border-top-left-radius: 8px; }
        .avatar-corner-tr { top: -6px; right: -6px; border-top-width: 2px; border-right-width: 2px; border-top-right-radius: 8px; }
        .avatar-corner-bl { bottom: -6px; left: -6px; border-bottom-width: 2px; border-left-width: 2px; border-bottom-left-radius: 8px; }
        .avatar-corner-br { bottom: -6px; right: -6px; border-bottom-width: 2px; border-right-width: 2px; border-bottom-right-radius: 8px; }

        .avatar-status {
          position: absolute;
          z-index: 3;
          left: 50%;
          bottom: -14px;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 0.9rem;
          transform: translateX(-50%) translateZ(30px);
          color: #d1fae5;
          border: 1px solid rgba(0,245,212,0.3);
          border-radius: 9999px;
          background: rgba(5,8,10,0.88);
          font-size: 0.74rem;
          font-weight: 600;
          white-space: nowrap;
          box-shadow: 0 0 18px rgba(0,245,212,0.15);
        }

        .avatar-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #00f5d4;
          box-shadow: 0 0 10px #00f5d4;
          animation: avatar-pulse 1.8s ease-in-out infinite;
        }

        .avatar-hint {
          margin: 1.6rem 0 0;
          color: #6b7280;
          font-family: monospace;
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          transition: opacity 0.6s ease;
        }
        .avatar-hint-hidden { opacity: 0; }
        @keyframes avatar-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.8); }
        }

        @media (prefers-reduced-motion: reduce) {
          .avatar-status-dot { animation: none; }
        }
      `}</style>
    </div>
  );
};

export default AvatarHero;
