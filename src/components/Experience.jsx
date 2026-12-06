import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, CheckCircle2 } from "lucide-react";

// Main roles: detailed cards on the timeline
const roles = [
  {
    duration: "Jan 2026 — Jun 2026",
    mode: "Remote",
    role: "Backend Developer Intern",
    company: "Meta Scifor Technologies",
    current: false,
    points: [
      "Developing backend services for a multi-tenant Gym B2B2C SaaS platform using FastAPI and PostgreSQL with gym_id-based tenant isolation across client organizations",
      "Implementing JWT-based authentication with 5-level role-based access control (RBAC) to secure multi-tenant operations",
      "Built an ACID-compliant POS transaction module and a QR-code based attendance tracking system",
      "Integrating real-time WebSocket-based live chat and Razorpay payment gateway for subscription billing",
      "Using Docker for containerized deployment and Redis/Celery for background task processing",
    ],
    tech: ["FastAPI", "PostgreSQL", "JWT & RBAC", "WebSockets", "Razorpay", "Docker", "Redis", "Celery"],
  },
  {
    duration: "Jun 2025 — Sep 2025",
    mode: "Remote",
    role: "Python Developer Trainee",
    company: "Meta Scifor Technologies",
    points: [
      "Completed structured training in core Python concepts including OOP, file handling, and exception handling",
      "Performed data preprocessing and exploratory analysis using Pandas and NumPy",
      "Built and evaluated Machine Learning models for classification and prediction tasks",
    ],
    tech: ["Python", "Pandas", "NumPy", "Machine Learning"],
  },
];

// Teaching and earlier experience: compact cards
const also = [
  {
    duration: "Aug 2025 — Jan 2026",
    role: "Teaching Assistant",
    company: "Dev Bhoomi Uttarakhand University",
    text: "Taught computer subjects to students of different departments, including BBA and MSc Forensic Science.",
  },
  {
    duration: "Feb 2024 — Apr 2024",
    role: "Computer Teacher",
    company: "Mother Miracle School",
    text: "Taught HTML and Python in computer classes.",
  },
];

const SHOWN_ON_PHONE = 3;

const Experience = () => {
  // On phones only the first 3 bullets show; the rest open with a button.
  const [open, setOpen] = useState({});
  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <section id="experience" className="exp-section">
      <div className="exp-container">
        <motion.div
          className="exp-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="exp-eyebrow">Where I've worked</p>
          <h2>Experience</h2>
        </motion.div>

        {/* Timeline */}
        <div className="exp-timeline">
          <div className="exp-line" />

          {roles.map((exp, index) => (
            <motion.article
              key={exp.role + exp.duration}
              className={`exp-card ${open[exp.role + exp.duration] ? "is-open" : ""}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.15 }}
            >
              <span className="exp-dot" />

              <div className="exp-card-top">
                <span className="exp-logo" aria-hidden="true">
                  <Briefcase size={20} />
                </span>
                <div className="exp-titles">
                  <h3>{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>
                <div className="exp-meta">
                  <span className="exp-date">{exp.duration}</span>
                  <span className="exp-mode">{exp.mode}</span>
                </div>
              </div>

              <ul className="exp-points">
                {exp.points.map((point, i) => (
                  <li key={point} className={i >= SHOWN_ON_PHONE ? "exp-extra" : undefined}>
                    <CheckCircle2 size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {exp.points.length > SHOWN_ON_PHONE && (
                <button
                  type="button"
                  className="exp-more"
                  onClick={() => toggle(exp.role + exp.duration)}
                  aria-expanded={Boolean(open[exp.role + exp.duration])}
                >
                  {open[exp.role + exp.duration]
                    ? "Show less"
                    : `Show ${exp.points.length - SHOWN_ON_PHONE} more`}
                </button>
              )}

              <div className="exp-tech">
                {exp.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Teaching & earlier */}
        <motion.div
          className="exp-also-head"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <GraduationCap size={18} />
          <h3>Teaching &amp; early experience</h3>
        </motion.div>

        <div className="exp-also">
          {also.map((item, index) => (
            <motion.article
              key={item.role + item.company}
              className="exp-mini"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <span className="exp-date">{item.duration}</span>
              <h4>{item.role}</h4>
              <p className="exp-company">{item.company}</p>
              <p className="exp-mini-text">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>

      <style>{`
        .exp-section {
          width: 100%;
          box-sizing: border-box;
          padding: clamp(2rem, 5vw, 3.5rem) 1.5rem;
          background: #05080a;
          overflow: hidden;
        }
        .exp-section *, .exp-section *::before, .exp-section *::after { box-sizing: border-box; }
        .exp-container { max-width: 960px; margin: 0 auto; width: 100%; }

        .exp-heading { margin-bottom: 2.5rem; }
        .exp-eyebrow {
          margin: 0 0 0.5rem;
          color: #00F5D4;
          font-family: monospace;
          font-size: 0.78rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
        }
        .exp-heading h2 {
          margin: 0;
          color: #fff;
          font-size: 2.25rem;
          font-weight: 800;
        }

        /* timeline */
        .exp-timeline { position: relative; padding-left: 2.25rem; }
        .exp-line {
          position: absolute;
          left: 6px;
          top: 14px;
          bottom: 14px;
          width: 2px;
          background: linear-gradient(180deg, #00F5D4 0%, rgba(0,245,212,0.12) 100%);
        }
        .exp-card {
          position: relative;
          margin-bottom: 1.75rem;
          padding: 1.5rem 1.6rem;
          border: 1px solid rgba(0,245,212,0.15);
          border-radius: 16px;
          background: linear-gradient(145deg, #0b1514, #080d0d);
          box-shadow: 0 0 20px rgba(0,245,212,0.04);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .exp-card:hover {
          border-color: rgba(0,245,212,0.5);
          box-shadow: 0 10px 30px rgba(0,245,212,0.08);
        }
        .exp-dot {
          position: absolute;
          left: calc(-2.25rem + 0px);
          top: 1.9rem;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #0b1514;
          border: 2px solid #00F5D4;
          box-shadow: 0 0 12px rgba(0,245,212,0.6);
        }

        .exp-card-top {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.1rem;
        }
        .exp-logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 44px;
          height: 44px;
          color: #00f5d4;
          border-radius: 12px;
          background: rgba(0,245,212,0.08);
          border: 1px solid rgba(0,245,212,0.28);
        }
        .exp-titles { flex: 1; min-width: 0; }
        .exp-titles h3 {
          margin: 0;
          color: #fff;
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1.3;
        }
        .exp-company { margin: 0.2rem 0 0; color: #c4b5fd; font-size: 0.9rem; font-weight: 500; }
        .exp-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.35rem;
          flex-shrink: 0;
        }
        .exp-date {
          color: #00F5D4;
          font-family: monospace;
          font-size: 0.78rem;
          white-space: nowrap;
        }
        .exp-mode {
          padding: 0.15rem 0.6rem;
          color: #9ca3af;
          font-size: 0.7rem;
          border: 1px solid rgba(148,163,184,0.25);
          border-radius: 9999px;
        }

        .exp-points {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .exp-points li {
          display: flex;
          gap: 0.65rem;
          color: #9ca3af;
          font-size: 0.93rem;
          line-height: 1.6;
        }
        .exp-points svg { flex-shrink: 0; margin-top: 0.25rem; color: #00F5D4; }

        .exp-tech { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-top: 1.2rem; }
        .exp-tech span {
          padding: 0.3rem 0.7rem;
          color: #00f5d4;
          font-size: 0.75rem;
          font-weight: 500;
          border: 1px solid rgba(0,245,212,0.22);
          border-radius: 9999px;
          background: rgba(0,245,212,0.06);
        }

        /* compact cards */
        .exp-also-head {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin: 2.5rem 0 1rem;
          color: #a78bfa;
        }
        .exp-also-head h3 { margin: 0; color: #e5e7eb; font-size: 1.1rem; font-weight: 700; }
        .exp-also {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .exp-mini {
          padding: 1.15rem 1.2rem;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          background: linear-gradient(145deg, #0b1514, #080d0d);
          transition: border-color 0.25s ease;
        }
        .exp-mini:hover { border-color: rgba(167,139,250,0.5); }
        .exp-mini h4 { margin: 0.5rem 0 0; color: #fff; font-size: 1rem; font-weight: 700; }
        .exp-mini .exp-company { margin-top: 0.2rem; }
        .exp-mini-text { margin: 0.7rem 0 0; color: #9ca3af; font-size: 0.85rem; line-height: 1.6; }

        .exp-more {
          display: none;
          margin-top: 0.9rem;
          padding: 0.35rem 0.9rem;
          color: #00f5d4;
          font-size: 0.8rem;
          font-weight: 600;
          border: 1px solid rgba(0,245,212,0.3);
          border-radius: 9999px;
          background: rgba(0,245,212,0.06);
          cursor: pointer;
        }

        @media (max-width: 800px) {
          .exp-also { grid-template-columns: minmax(0, 1fr); }
        }
        @media (max-width: 640px) {
          .exp-points li.exp-extra { display: none; }
          .exp-card.is-open .exp-points li.exp-extra { display: flex; }
          .exp-more { display: inline-flex; }
          .exp-also { grid-template-columns: minmax(0, 1fr); }
          .exp-timeline { padding-left: 1.6rem; }
          .exp-dot { left: -1.6rem; }
          .exp-card { padding: 1.2rem; }
          .exp-card-top { flex-wrap: wrap; }
          .exp-meta { flex-direction: row; align-items: center; width: 100%; justify-content: space-between; }
        }
      `}</style>
    </section>
  );
};

export default Experience;
