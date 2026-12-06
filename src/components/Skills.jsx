import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  SiPython,
  SiCplusplus,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiDjango,
  SiFlask,
  SiFastapi,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiGithub,
  SiJupyter,
  SiStreamlit,
} from "react-icons/si";
import { FaChartBar, FaCss3Alt, FaJava } from "react-icons/fa";
import {
  Brain,
  BarChart3,
  Code2,
  Database,
  Globe,
  Network,
  PieChart,
  Server,
  Sigma,
  Terminal,
  Wrench,
} from "lucide-react";

const categories = [
  {
    title: "Programming Languages",
    short: "Languages",
    icon: Code2,
    accent: "#00f5d4",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "C++", icon: SiCplusplus },
      { name: "SQL", icon: SiMysql },
    ],
  },
  {
    title: "AI / ML",
    short: "AI / ML",
    icon: Brain,
    accent: "#a78bfa",
    skills: [
      { name: "NumPy", icon: SiNumpy },
      { name: "Pandas", icon: SiPandas },
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "Machine Learning", icon: Brain },
    ],
  },
  {
    title: "Data & Visualization",
    short: "Data",
    icon: BarChart3,
    accent: "#fbbf24",
    skills: [
      { name: "Power BI", icon: FaChartBar },
      { name: "Data Visualization", icon: PieChart },
      { name: "Statistics", icon: Sigma },
      { name: "Database Management", icon: Database },
    ],
  },
  {
    title: "Tools & Platforms",
    short: "Tools",
    icon: Wrench,
    accent: "#60a5fa",
    skills: [
      { name: "Git & GitHub", icon: SiGithub },
      { name: "Jupyter Notebook", icon: SiJupyter },
      { name: "Streamlit", icon: SiStreamlit },
      { name: "VS Code", icon: Terminal },
    ],
  },
  {
    title: "Backend Development",
    short: "Backend",
    icon: Server,
    accent: "#34d399",
    skills: [
      { name: "Django", icon: SiDjango },
      { name: "Flask", icon: SiFlask },
      { name: "FastAPI", icon: SiFastapi },
      { name: "REST APIs", icon: Network },
    ],
  },
  {
    title: "Web Technologies",
    short: "Web",
    icon: Globe,
    accent: "#f472b6",
    skills: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
];

// Core stack shown in the scrolling strip (looked up by name from above)
const CORE = [
  "Python",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "SQL",
  "Power BI",
  "Django",
  "FastAPI",
  "React",
  "Streamlit",
  "Git & GitHub",
];
const allSkills = categories.flatMap((c) =>
  c.skills.map((s) => ({ ...s, accent: c.accent }))
);
const coreSkills = CORE.map((name) => allSkills.find((s) => s.name === name));
const totalSkills = allSkills.length;

const Skills = () => {
  // phone layout: one filterable cloud instead of six tall cards
  const [mobileCat, setMobileCat] = useState("All");
  const cloud =
    mobileCat === "All"
      ? allSkills
      : allSkills.filter(
          (s) => categories.find((c) => c.short === mobileCat)?.skills.some((x) => x.name === s.name)
        );

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true }}
        >
          <p className="skills-eyebrow">MY TECH STACK</p>
          <h2>Technologies I Work With</h2>
          <p className="skills-subtitle">
            {totalSkills} tools across AI, data and web, used to turn ideas into
            intelligent solutions.
          </p>
        </motion.div>

        {/* Scrolling strip of the core stack */}
        <div className="skills-marquee" aria-label="Core technologies">
          <div className="skills-marquee-track">
            {[...coreSkills, ...coreSkills].map(({ name, icon: Icon, accent }, i) => (
              <span
                className="marquee-pill"
                key={`${name}-${i}`}
                style={{ "--accent": accent }}
                aria-hidden={i >= coreSkills.length}
              >
                <Icon />
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* Phone layout */}
        <div className="skills-mobile">
          <div className="skills-chips" role="tablist" aria-label="Skill categories">
            {["All", ...categories.map((c) => c.short)].map((name) => {
              const cat = categories.find((c) => c.short === name);
              const on = mobileCat === name;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  className={`skills-chip-tab ${on ? "is-on" : ""}`}
                  style={{ "--accent": cat ? cat.accent : "#00f5d4" }}
                  onClick={() => setMobileCat(name)}
                >
                  {name}
                </button>
              );
            })}
          </div>

          <motion.div layout className="skills-cloud">
            <AnimatePresence mode="popLayout">
              {cloud.map(({ name, icon: Icon, accent }) => (
                <motion.span
                  layout
                  key={name}
                  className="cloud-pill"
                  style={{ "--accent": accent }}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.25 }}
                >
                  <Icon />
                  {name}
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="skills-grid">
          {categories.map((category, index) => {
            const HeaderIcon = category.icon;
            return (
              <motion.article
                className="skills-card"
                key={category.title}
                style={{ "--accent": category.accent }}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
                viewport={{ once: true, amount: 0.15 }}
              >
                <header className="skills-card-head">
                  <span className="skills-card-icon">
                    <HeaderIcon size={18} />
                  </span>
                  <h3>{category.title}</h3>
                  <span className="skills-card-count">{category.skills.length}</span>
                </header>

                <div className="skills-tiles">
                  {category.skills.map(({ name, icon: Icon }, skillIndex) => (
                    <motion.div
                      className="skill-tile"
                      key={name}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <span className="skill-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="skill-name">{name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <style>{`
        .skills-section {
          position: relative;
          width: 100%;
          box-sizing: border-box;
          overflow: hidden;
          padding: clamp(2.5rem, 5vw, 4rem) 1.5rem;
          color: #f5f7f8;
          background:
            radial-gradient(ellipse at 12% 12%, rgba(0, 245, 212, 0.07), transparent 38%),
            radial-gradient(ellipse at 88% 85%, rgba(99, 102, 241, 0.07), transparent 36%),
            #0C0C0C;
        }
        .skills-container { width: 100%; max-width: 1080px; margin: 0 auto; }

        .skills-heading { margin-bottom: 1.75rem; text-align: center; }
        .skills-eyebrow {
          margin: 0 0 0.65rem;
          color: #00f5d4;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.28em;
          text-transform: uppercase;
        }
        .skills-heading h2 {
          margin: 0;
          color: #f8fafc;
          font-size: clamp(2rem, 4vw, 2.75rem);
          font-weight: 800;
          line-height: 1.2;
        }
        .skills-subtitle {
          max-width: 600px;
          margin: 0.8rem auto 0;
          color: #a1a1aa;
          font-size: 0.98rem;
          line-height: 1.7;
        }

        /* ---------- scrolling strip ---------- */
        .skills-marquee {
          position: relative;
          margin: 0 0 1.75rem;
          padding: 0.2rem 0;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
        }
        .skills-marquee-track {
          display: flex;
          width: max-content;
          gap: 0.75rem;
          animation: skills-scroll 38s linear infinite;
        }
        .skills-marquee:hover .skills-marquee-track { animation-play-state: paused; }
        .marquee-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.55rem 1rem;
          color: #e5e7eb;
          font-size: 0.85rem;
          font-weight: 600;
          white-space: nowrap;
          border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
          border-radius: 9999px;
          background: color-mix(in srgb, var(--accent) 8%, #0b1010);
        }
        .marquee-pill svg { color: var(--accent); font-size: 1rem; }
        @keyframes skills-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(calc(-50% - 0.375rem)); }
        }

        /* ---------- category cards ---------- */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.2rem;
        }
        .skills-card {
          position: relative;
          min-width: 0;
          padding: 1.3rem 1.3rem 1.4rem;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 1rem;
          background:
            radial-gradient(ellipse at 0% 0%, color-mix(in srgb, var(--accent) 10%, transparent), transparent 55%),
            linear-gradient(145deg, rgba(19,22,24,0.96), rgba(12,12,12,0.96));
          box-shadow: 0 12px 34px rgba(0,0,0,0.2);
          transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        }
        .skills-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 1.3rem;
          width: 3rem;
          height: 2px;
          border-radius: 2px;
          background: var(--accent);
          box-shadow: 0 0 14px var(--accent);
        }
        .skills-card:hover {
          transform: translateY(-4px);
          border-color: color-mix(in srgb, var(--accent) 50%, transparent);
          box-shadow: 0 14px 34px color-mix(in srgb, var(--accent) 12%, transparent);
        }

        .skills-card-head {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          margin-bottom: 1.1rem;
        }
        .skills-card-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          color: var(--accent);
          border-radius: 10px;
          background: color-mix(in srgb, var(--accent) 12%, transparent);
          border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
        }
        .skills-card h3 {
          flex: 1;
          margin: 0;
          color: #f5f7f8;
          font-size: 0.98rem;
          font-weight: 700;
        }
        .skills-card-count {
          color: var(--accent);
          font-family: monospace;
          font-size: 0.75rem;
          opacity: 0.85;
        }

        .skills-tiles {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
          gap: 0.65rem;
        }
        .skill-tile {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          min-height: 82px;
          padding: 0.8rem 0.5rem;
          text-align: center;
          border: 1px solid rgba(148,163,184,0.14);
          border-radius: 0.8rem;
          background: rgba(255,255,255,0.025);
          color: #d4d4d8;
          transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease, color 0.25s ease;
        }
        .skill-tile:hover {
          transform: translateY(-3px);
          border-color: color-mix(in srgb, var(--accent) 55%, transparent);
          background: color-mix(in srgb, var(--accent) 9%, transparent);
          color: #fff;
        }
        .skill-icon {
          display: inline-flex;
          color: var(--accent);
          font-size: 1.5rem;
          line-height: 1;
        }
        .skill-name {
          font-size: 0.76rem;
          font-weight: 500;
          line-height: 1.3;
          overflow-wrap: anywhere;
        }

        /* ---------- phone: compact filterable cloud ---------- */
        .skills-mobile { display: none; }
        .skills-chips {
          display: flex;
          gap: 0.5rem;
          margin: 0 -1.1rem 1.1rem;
          padding: 0.15rem 1.1rem 0.4rem;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .skills-chips::-webkit-scrollbar { display: none; }
        .skills-chip-tab {
          flex: 0 0 auto;
          padding: 0.45rem 0.95rem;
          color: #9ca3af;
          font-size: 0.82rem;
          font-weight: 600;
          white-space: nowrap;
          border: 1px solid rgba(148,163,184,0.22);
          border-radius: 9999px;
          background: rgba(11,21,20,0.7);
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .skills-chip-tab.is-on {
          color: #05080a;
          border-color: transparent;
          background: var(--accent);
          box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 45%, transparent);
        }
        .skills-cloud { display: flex; flex-wrap: wrap; gap: 0.55rem; }
        .cloud-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 0.85rem;
          color: #e5e7eb;
          font-size: 0.82rem;
          font-weight: 500;
          border: 1px solid color-mix(in srgb, var(--accent) 38%, transparent);
          border-radius: 9999px;
          background: color-mix(in srgb, var(--accent) 9%, #0b1010);
        }
        .cloud-pill svg { color: var(--accent); font-size: 1rem; flex-shrink: 0; }

        @media (max-width: 680px) {
          .skills-section { padding: 2rem 1.1rem; }
          .skills-grid, .skills-marquee { display: none; }
          .skills-mobile { display: block; }
          .skills-heading { margin-bottom: 1.25rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-marquee-track { animation: none; flex-wrap: wrap; width: auto; justify-content: center; }
          .skills-card, .skill-tile { transition: none !important; }
        }
      `}</style>
    </section>
  );
};

export default Skills;
