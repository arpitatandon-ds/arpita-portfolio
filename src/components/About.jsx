import { motion } from "framer-motion";
import { Brain, Code2, BarChart3 } from "lucide-react";
import profileImg from "../assets/Arpita.png";

const focus = [
  {
    icon: <Brain size={20} />,
    title: "AI & Machine Learning",
    text: "Prediction models and Streamlit apps built with Python and scikit-learn.",
  },
  {
    icon: <Code2 size={20} />,
    title: "Full-Stack Development",
    text: "Web apps with Django, FastAPI and React JS, from database to UI.",
  },
  {
    icon: <BarChart3 size={20} />,
    title: "Data Analytics",
    text: "Dashboards and insights with Power BI, Pandas and SQL.",
  },
];

const roles = [
  "AI Developer",
  "Data Analyst",
  "Python Developer",
  "Backend Developer",
];

const facts = [
  { number: "4", label: "Projects built" },
  { number: "5", label: "Certificates" },
  { number: "20+", label: "Technologies" },
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-glow" />

      <div className="about-container">
        {/* LEFT: photo cutout with spotlight */}
        <motion.div
          className="about-photo-column"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="about-photo-card">
            <div className="about-photo-spot" />
            <div className="about-photo-clip">
              <img
                src={profileImg}
                alt="Arpita Tandon"
                className="about-photo"
                draggable="false"
              />
            </div>

          </div>
        </motion.div>

        {/* RIGHT: content */}
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="about-eyebrow">About Me</p>

          <h2 className="about-heading">
            Building Intelligent Solutions With{" "}
            <span className="about-gradient-text">Data &amp; Technology</span>
          </h2>

          <p className="about-description">
            I'm an MCA graduate (Data Science &amp; AI) who enjoys turning data
            into working products: machine learning apps, dashboards and
            full-stack web applications.
          </p>
          <p className="about-description">
            I learn by building. Hands-on training in Python, Data Structures
            &amp; Algorithms in C and React JS, AWS and Power BI
            certifications, and three hackathons at DBUU, where I also worked
            as a Teaching Assistant. Now I'm looking for my first full-time
            role to keep learning and ship real work.
          </p>

          {/* What I do */}
          <div className="about-focus">
            {focus.map((item, index) => (
              <motion.div
                key={item.title}
                className="about-focus-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <span className="about-focus-icon">{item.icon}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Roles + quick numbers */}
          <div className="about-roles" aria-label="Roles I am looking for">
            <span className="about-roles-label">Open to roles</span>
            {roles.map((role) => (
              <span className="about-role-pill" key={role}>
                {role}
              </span>
            ))}
          </div>

          <ul className="about-facts">
            {facts.map((f) => (
              <li key={f.label}>
                <strong>{f.number}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <style>{`
        .about-section {
          position: relative;
          width: 100%;
          box-sizing: border-box;
          padding: clamp(3rem, 6vw, 5rem) clamp(1rem, 4vw, 2rem);
          background: #05080a;
          overflow: hidden;
        }
        .about-section *, .about-section *::before, .about-section *::after {
          box-sizing: border-box;
        }
        .about-glow {
          position: absolute;
          left: -4rem;
          top: 4rem;
          width: 28rem;
          height: 28rem;
          max-width: 90vw;
          background: radial-gradient(circle, rgba(0,245,212,0.9), transparent 68%);
          opacity: 0.08;
          pointer-events: none;
        }

        .about-container {
          position: relative;
          width: 100%;
          max-width: 1152px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
          gap: clamp(2rem, 5vw, 4.5rem);
          align-items: center;
        }

        /* ---------- Photo ---------- */
        .about-photo-column {
          display: flex;
          justify-content: center;
          padding-top: 2.5rem; /* room for the head that pops out of the card */
        }
        .about-photo-card {
          position: relative;
          width: min(100%, 340px);
          aspect-ratio: 4 / 5;
          border-radius: 28px;
          border: 1px solid rgba(0,245,212,0.3);
          background:
            linear-gradient(rgba(0,245,212,0.05) 1px, transparent 1px) 0 0 / 28px 28px,
            linear-gradient(90deg, rgba(0,245,212,0.05) 1px, transparent 1px) 0 0 / 28px 28px,
            linear-gradient(160deg, #0d1f1d 0%, #07100f 70%);
          box-shadow: 0 0 60px rgba(0,245,212,0.16), inset 0 0 40px rgba(0,245,212,0.06);
        }
        .about-photo-spot {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(ellipse 70% 55% at 50% 38%, rgba(0,245,212,0.38), transparent 72%);
          pointer-events: none;
        }
        /* clips the bottom (rounded corners) but lets the head pop out on top */
        .about-photo-clip {
          position: absolute;
          inset: 0;
          clip-path: inset(-14% 0 0 0 round 0 0 28px 28px);
        }
        .about-photo {
          position: absolute;
          bottom: 0;
          left: 50%;
          height: 112%;
          width: auto;
          max-width: none;
          transform: translateX(-50%);
          filter: drop-shadow(0 0 18px rgba(0,245,212,0.28));
          user-select: none;
        }

        /* ---------- Content ---------- */
        .about-content { min-width: 0; width: 100%; }

        .about-eyebrow {
          margin: 0 0 1rem;
          color: #00F5D4;
          font-family: monospace;
          font-size: 0.85rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
        }
        .about-heading {
          margin: 0;
          color: #fff;
          font-size: clamp(1.8rem, 3vw, 2.5rem);
          font-weight: 700;
          line-height: 1.2;
          overflow-wrap: break-word;
        }
        .about-gradient-text {
          background: linear-gradient(90deg, #00F5D4 0%, #8b5cf6 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .about-description {
          max-width: 38rem;
          margin: 1.25rem 0 0;
          color: #9ca3af;
          font-size: 1rem;
          line-height: 1.8;
        }
        .about-description + .about-description { margin-top: 0.9rem; }

        /* What I do */
        .about-focus {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.9rem;
          margin-top: 1.75rem;
        }
        .about-focus-card {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 1.1rem;
          border: 1px solid rgba(0,245,212,0.15);
          border-radius: 14px;
          background: linear-gradient(145deg, #0b1514, #080d0d);
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .about-focus-card:hover {
          border-color: rgba(0,245,212,0.55);
          box-shadow: 0 8px 24px rgba(0,245,212,0.08);
        }
        .about-focus-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          color: #00f5d4;
          border-radius: 10px;
          background: rgba(0,245,212,0.08);
          border: 1px solid rgba(0,245,212,0.25);
        }
        .about-focus-card h3 {
          margin: 0 0 0.3rem;
          color: #fff;
          font-size: 0.95rem;
          font-weight: 600;
        }
        .about-focus-card p {
          margin: 0;
          color: #9ca3af;
          font-size: 0.8rem;
          line-height: 1.55;
        }

        /* Roles + facts */
        .about-roles {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1.6rem;
        }
        .about-roles-label {
          margin-right: 0.25rem;
          color: #6b7280;
          font-family: monospace;
          font-size: 0.72rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        .about-role-pill {
          padding: 0.35rem 0.8rem;
          color: #00f5d4;
          font-size: 0.8rem;
          font-weight: 500;
          border: 1px solid rgba(0,245,212,0.25);
          border-radius: 9999px;
          background: rgba(0,245,212,0.06);
        }
        .about-facts {
          display: flex;
          flex-wrap: wrap;
          gap: 2.25rem;
          margin: 1.5rem 0 0;
          padding: 1.1rem 0 0;
          list-style: none;
          border-top: 1px solid rgba(0,245,212,0.14);
        }
        .about-facts li { display: flex; align-items: baseline; gap: 0.55rem; }
        .about-facts strong {
          color: #00f5d4;
          font-size: 1.6rem;
          font-weight: 700;
          line-height: 1;
        }
        .about-facts span { color: #9ca3af; font-size: 0.82rem; }

        /* ---------- Responsive ---------- */
        @media (max-width: 900px) {
          .about-container { grid-template-columns: minmax(0, 1fr); gap: 2.25rem; }
          .about-photo-card { width: min(100%, 300px); }
        }
        @media (max-width: 640px) {
          .about-focus { grid-template-columns: minmax(0, 1fr); }
          .about-focus-card { flex-direction: row; align-items: flex-start; }
          .about-facts { gap: 1.5rem; }
        }
      `}</style>
    </section>
  );
};

export default About;