import { useMemo } from "react";

// Pure-CSS particles: the browser animates them on the compositor, so they
// cost the main thread (and the avatar's cursor tracking) nothing.
const Particles = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 5 + Math.random() * 5,
        delay: i * 0.2,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <span
          key={i}
          className="hero-particle absolute w-1 h-1 bg-[#00F5D4] rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
      <style>{`
        .hero-particle {
          opacity: 0;
          animation: hero-particle-rise linear infinite;
        }
        @keyframes hero-particle-rise {
          0%   { opacity: 0; transform: translateY(0); }
          50%  { opacity: 1; }
          100% { opacity: 0; transform: translateY(-100px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-particle { animation: none; }
        }
      `}</style>
    </div>
  );
};

export default Particles;
