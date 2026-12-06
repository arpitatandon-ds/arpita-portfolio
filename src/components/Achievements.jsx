import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import XTechnica from "../assets/Certificates/X-Technica_Hackathon.jpg";
import Padmavyuh from "../assets/Certificates/Padmavyuh_Hackathon.jpg";
import RecentTech from "../assets/Certificates/RecentEmergingTechno_Volunteer.jpg";
import Lakshagraha from "../assets/Certificates/Lakshagrah_Hackathon.jpeg";
import PosterCompetition from "../assets/Certificates/Poster_Competition.jpeg";
import DrugAbuse from "../assets/Certificates/DrugAbusePoster_Competition.jpeg";

const achievements = [
  {
    tag: "Hackathon",
    title: "X Technica Hackathon",
    organization: "IEEE Student Chapter, DBUU",
    role: "Participant · Hackathon, speaker session & hands-on · 7–8 September 2024",
    certificateUrl: XTechnica,
  },
  {
    tag: "Hackathon",
    title: "Padmavyuh Hackathon 3.0",
    organization: "Dept. of CSE with CSI Student Chapter & IIC, DBUU",
    role: "Participant · 14–15 October 2024",
    certificateUrl: Padmavyuh,
  },
  {
    tag: "Hackathon",
    title: "Lakshagriha Hackathon 4.0",
    organization: "Dept. of CSE, DBUU",
    role: "Participant · Coding competition & model making · 17–18 April 2025",
    certificateUrl: Lakshagraha,
  },
  {
    tag: "Event",
    title: "International Symposium — Recent Trends in Emerging Technologies 4.0",
    organization: "Dept. of CSE, School of Engineering & Computing, DBUU",
    role: "Student Volunteer · 22–23 November 2024",
    certificateUrl: RecentTech,
  },
  {
    tag: "Award",
    title: "Poster Competition — 3rd Position",
    organization: "Omkarananda Institute of Management & Technology",
    role: "Third position · 9 November 2023",
    certificateUrl: PosterCompetition,
  },
  {
    tag: "Award",
    title: "Campaign Against Drug Abuse & Illicit Trafficking",
    organization: "Omkarananda Institute of Management & Technology",
    role: "Volunteer · Third position in poster making",
    certificateUrl: DrugAbuse,
  },
];

const Achievements = () => {
  const [open, setOpen] = useState(0);
  return (
    <section
      id="achievements"
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: "1.25rem 1.5rem",
        backgroundColor: "#05080a",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto", width: "100%" }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          style={{ marginBottom: "1.5rem" }}
        >
          <p
            style={{
              color: "#00F5D4",
              fontSize: "0.75rem",
              fontFamily: "monospace",
              letterSpacing: "0.15em",
              margin: "0 0 0.5rem",
              textTransform: "uppercase",
            }}
          >
            Hackathons, Events & Recognition
          </p>
          <h2 style={{ fontSize: "2.25rem", fontWeight: 800, color: "#fff", margin: 0 }}>
            Achievements<span style={{ color: "#00F5D4" }}>.</span>
          </h2>
        </motion.div>

        <div
          className="ach-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "1rem",
          }}
        >
          {achievements.map((item, index) => (
            <motion.article
              key={`${item.title}-${index}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              style={{
                padding: "1.25rem",
                borderRadius: "12px",
                background: "linear-gradient(145deg, #0b1514, #080d0d)",
                border: "1px solid rgba(0,245,212,0.15)",
                boxShadow: "0 0 15px rgba(0,245,212,0.04)",
                transition: "border-color 0.25s ease, box-shadow 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,245,212,0.55)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,245,212,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,245,212,0.15)";
                e.currentTarget.style.boxShadow = "0 0 15px rgba(0,245,212,0.04)";
              }}
            >
              <div style={{ color: "#00F5D4", fontSize: "0.75rem", fontFamily: "monospace", marginBottom: "0.8rem" }}>
                {String(index + 1).padStart(2, "0")} / {item.tag.toUpperCase()}
              </div>
              <h3 style={{ color: "#fff", fontSize: "1.02rem", lineHeight: 1.5, margin: "0 0 0.45rem" }}>
                {item.title}
              </h3>
              <p style={{ color: "#9ca3af", fontSize: "0.85rem", margin: "0 0 0.55rem", lineHeight: 1.6 }}>
                {item.organization}
              </p>
              <p style={{ color: "#b7c5c3", fontSize: "0.8rem", margin: "0 0 1rem", lineHeight: 1.6 }}>
                {item.role}
              </p>
              <a
                href={item.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#00F5D4", fontFamily: "monospace", fontSize: "0.8rem", textDecoration: "none" }}
              >
                View Certificate ↗
              </a>
            </motion.article>
          ))}
        </div>

        {/* phone: compact accordion */}
        <div className="ach-list">
          {achievements.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.title} className={`ach-row ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="ach-row-head"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="ach-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ach-main">
                    <span className={`ach-chip t-${item.tag.toLowerCase()}`}>{item.tag}</span>
                    <span className="ach-title">{item.title}</span>
                  </span>
                  <ChevronDown size={18} className="ach-chev" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="ach-detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="ach-org">{item.organization}</p>
                      <p className="ach-role">{item.role}</p>
                      <a href={item.certificateUrl} target="_blank" rel="noopener noreferrer">
                        View Certificate ↗
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        .ach-list { display: none; }
        @media (max-width: 640px) {
          .ach-grid { display: none !important; }
          .ach-list { display: flex; flex-direction: column; gap: 0.6rem; }
          .ach-row {
            border-radius: 12px;
            background: linear-gradient(145deg, #0b1514, #080d0d);
            border: 1px solid rgba(0,245,212,0.14);
            overflow: hidden;
            transition: border-color .25s ease;
          }
          .ach-row.is-open { border-color: rgba(0,245,212,0.5); }
          .ach-row-head {
            display: flex; align-items: center; gap: 0.8rem; width: 100%;
            padding: 0.8rem 0.9rem; text-align: left; color: #fff;
            background: none; border: none; cursor: pointer;
          }
          .ach-idx { color: #00F5D4; font-family: monospace; font-size: 1.05rem; font-weight: 700; opacity: .8; }
          .ach-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.3rem; }
          .ach-chip {
            align-self: flex-start; padding: 0.1rem 0.5rem; font-family: monospace;
            font-size: 0.6rem; letter-spacing: .1em; text-transform: uppercase;
            border-radius: 9999px; border: 1px solid currentColor;
          }
          .ach-chip.t-hackathon { color: #00F5D4; }
          .ach-chip.t-event { color: #a78bfa; }
          .ach-chip.t-award { color: #fbbf24; }
          .ach-title {
            font-size: 0.92rem; font-weight: 600; line-height: 1.35;
            display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
          }
          .ach-row.is-open .ach-title { -webkit-line-clamp: unset; display: block; }
          .ach-chev { color: #00F5D4; flex-shrink: 0; transition: transform .25s ease; }
          .ach-row.is-open .ach-chev { transform: rotate(180deg); }
          .ach-detail { padding: 0 0.9rem 0.9rem 2.8rem; overflow: hidden; }
          .ach-org { margin: 0 0 0.3rem; color: #9ca3af; font-size: 0.82rem; line-height: 1.55; }
          .ach-role { margin: 0 0 0.7rem; color: #b7c5c3; font-size: 0.78rem; line-height: 1.55; }
          .ach-detail a { color: #00F5D4; font-family: monospace; font-size: 0.8rem; text-decoration: none; }
        }
      `}</style>
    </section>
  );
};

export default Achievements;
