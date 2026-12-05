import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BadgeCheck, GraduationCap } from "lucide-react";
import AWS_Certificate from "../assets/Certificates/AWS-certificate.jpeg";
import AWS_badge from "../assets/Certificates/aws-certified-badge.png";
import PBI_Certificate from "../assets/Certificates/microsoft-certificate.jpeg";
import PBI_badge from "../assets/Certificates/microsoft-certified-badge.png";
import MetaScifor from "../assets/Certificates/MetaScifor_Python_Training.jpg";
import WaveDSA from "../assets/Certificates/Wave_DSA_Training.jpeg";
import ReactTraining from "../assets/Certificates/ReactJs_Training.jpeg";

const TABS = ["All", "Professional", "Training"];

const certifications = [
  {
    category: "Professional",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    meta: "Issued Oct 2025 · Valid through Oct 2028",
    credentialUrl: AWS_Certificate,
    badge: "AWS",
    badgeImage: AWS_badge,
  },
  {
    category: "Professional",
    title: "Microsoft Certified: Power BI Data Analyst Associate",
    issuer: "Microsoft",
    meta: "Issued Apr 2026 · Valid through Apr 2027",
    credentialUrl: PBI_Certificate,
    badge: "PL",
    badgeImage: PBI_badge,
  },
  {
    category: "Training",
    title: "Python Development Training",
    issuer: "Meta Scifor Technologies",
    meta: "2 Jun – 9 Sep 2025 · Python, Django, FastAPI",
    credentialUrl: MetaScifor,
    badge: "PY",
  },
  {
    category: "Training",
    title: "Data Structures & Algorithms using C",
    issuer: "Wave Techtronics · at DBUU, Dehradun",
    meta: "45-day training · Jun – Jul 2025",
    credentialUrl: WaveDSA,
    badge: "DSA",
  },
  {
    category: "Training",
    title: "React JS Training",
    issuer: "DevB Infotech · at OIMT, Rishikesh",
    meta: "24 Apr – 10 May 2024",
    credentialUrl: ReactTraining,
    badge: "JS",
  },
];

const Certifications = () => {
  const [tab, setTab] = useState("All");
  const visible = certifications.filter(
    (cert) => tab === "All" || cert.category === tab
  );
  const count = (name) =>
    name === "All"
      ? certifications.length
      : certifications.filter((c) => c.category === name).length;

  return (
    <section
      id="certifications"
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: "1.25rem 1.5rem",
        backgroundColor: "#05080a",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto", width: "100%" }}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ marginBottom: "1.5rem" }}
        >
          <h2
            style={{
              fontSize: "2.25rem",
              fontWeight: 800,
              color: "#fff",
              margin: 0,
            }}
          >
            Certifications
          </h2>
          <p
            style={{
              color: "#9ca3af",
              fontSize: "0.95rem",
              margin: "0.5rem 0 0",
            }}
          >
            Industry credentials and hands-on training I have completed.
          </p>
        </motion.div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Certificate type"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.6rem",
            marginBottom: "1.75rem",
          }}
        >
          {TABS.map((name) => {
            const active = tab === name;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(name)}
                style={{
                  padding: "0.45rem 1rem",
                  color: active ? "#05080a" : "#9ca3af",
                  background: active
                    ? "linear-gradient(90deg,#00F5D4,#8b5cf6)"
                    : "rgba(11,21,20,0.7)",
                  border: active
                    ? "1px solid transparent"
                    : "1px solid rgba(0,245,212,0.2)",
                  borderRadius: "9999px",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                }}
              >
                {name}
                <span style={{ opacity: 0.7, marginLeft: "0.4rem" }}>
                  {count(name)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificate cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
            gap: "1.5rem",
          }}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((cert) => (
              <motion.a
                layout
                key={cert.title}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -4 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.9rem",
                  textDecoration: "none",
                  backgroundColor: "#0b1514",
                  border: "1px solid rgba(0, 245, 212, 0.15)",
                  borderRadius: "0.75rem",
                  padding: "1.4rem 1.5rem",
                  boxShadow: "0 0 15px rgba(0,245,212,0.06)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(0, 245, 212, 0.6)";
                  e.currentTarget.style.boxShadow = "0 0 25px rgba(0,245,212,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(0, 245, 212, 0.15)";
                  e.currentTarget.style.boxShadow = "0 0 15px rgba(0,245,212,0.06)";
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  {/* Badge */}
                  <span
                    style={{
                      flexShrink: 0,
                      width: "44px",
                      height: "44px",
                      borderRadius: cert.badgeImage ? "0.4rem" : "50%",
                      backgroundColor: cert.badgeImage
                        ? "transparent"
                        : "rgba(0, 245, 212, 0.08)",
                      border: cert.badgeImage
                        ? "none"
                        : "1px solid rgba(0, 245, 212, 0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#00F5D4",
                      fontFamily: "monospace",
                      fontSize: cert.badge.length > 2 ? "0.68rem" : "0.8rem",
                      fontWeight: 700,
                      overflow: "hidden",
                    }}
                  >
                    {cert.badgeImage ? (
                      <img
                        src={cert.badgeImage}
                        alt=""
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      />
                    ) : (
                      cert.badge
                    )}
                  </span>

                  <div style={{ minWidth: 0 }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.3rem",
                        marginBottom: "0.35rem",
                        color: cert.category === "Professional" ? "#00F5D4" : "#a78bfa",
                        fontFamily: "monospace",
                        fontSize: "0.68rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      {cert.category === "Professional" ? (
                        <BadgeCheck size={13} />
                      ) : (
                        <GraduationCap size={13} />
                      )}
                      {cert.category}
                    </span>
                    <h3
                      style={{
                        color: "#fff",
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        lineHeight: 1.3,
                        margin: 0,
                      }}
                    >
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <div>
                  <p style={{ color: "#d1d5db", fontSize: "0.85rem", margin: 0 }}>
                    {cert.issuer}
                  </p>
                  <p
                    style={{
                      color: "#6b7280",
                      fontFamily: "monospace",
                      fontSize: "0.78rem",
                      margin: "0.3rem 0 0",
                    }}
                  >
                    {cert.meta}
                  </p>
                </div>

                <span
                  style={{
                    marginTop: "auto",
                    color: "#00F5D4",
                    fontFamily: "monospace",
                    fontSize: "0.8rem",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                  }}
                >
                  view certificate ↗
                </span>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
