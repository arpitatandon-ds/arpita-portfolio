import { useRef, useState } from "react";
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
  const [slide, setSlide] = useState(0);
  const railRef = useRef(null);

  const visible = certifications.filter(
    (cert) => tab === "All" || cert.category === tab
  );
  const count = (name) =>
    name === "All"
      ? certifications.length
      : certifications.filter((c) => c.category === name).length;

  const changeTab = (name) => {
    setTab(name);
    setSlide(0);
    if (railRef.current) railRef.current.scrollTo({ left: 0, behavior: "auto" });
  };

  // phone: which card is centred in the swipe rail
  const onRailScroll = () => {
    const rail = railRef.current;
    if (!rail || !rail.firstElementChild) return;
    const step = rail.firstElementChild.getBoundingClientRect().width + 16;
    setSlide(Math.min(visible.length - 1, Math.max(0, Math.round(rail.scrollLeft / step))));
  };

  return (
    <section id="certifications" className="cert-section">
      <div className="cert-container">
        {/* Heading */}
        <motion.div
          className="cert-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Certifications</h2>
          <p>Industry credentials and hands-on training I have completed.</p>
        </motion.div>

        {/* Tabs */}
        <div className="cert-tabs" role="tablist" aria-label="Certificate type">
          {TABS.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={tab === name}
              className={`cert-tab ${tab === name ? "is-on" : ""}`}
              onClick={() => changeTab(name)}
            >
              {name}
              <span>{count(name)}</span>
            </button>
          ))}
        </div>

        {/* Cards (grid on laptop, swipe rail on phone) */}
        <div className="cert-rail" ref={railRef} onScroll={onRailScroll}>
          <AnimatePresence mode="popLayout">
            {visible.map((cert) => (
              <motion.a
                layout
                key={cert.title}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                {/* certificate preview: phone only */}
                <span className="cert-cover">
                  <img src={cert.credentialUrl} alt="" loading="lazy" draggable="false" />
                  <span className="cert-cover-fade" />
                  <span
                    className={`cert-tag ${cert.category === "Professional" ? "is-pro" : "is-train"}`}
                  >
                    {cert.category === "Professional" ? (
                      <BadgeCheck size={12} />
                    ) : (
                      <GraduationCap size={12} />
                    )}
                    {cert.category}
                  </span>
                </span>

                <span className="cert-body">
                  <span className="cert-head">
                    <span className={`cert-badge ${cert.badgeImage ? "has-img" : ""}`}>
                      {cert.badgeImage ? (
                        <img src={cert.badgeImage} alt="" />
                      ) : (
                        cert.badge
                      )}
                    </span>

                    <span className="cert-titles">
                      <span
                        className={`cert-kind ${cert.category === "Professional" ? "is-pro" : "is-train"}`}
                      >
                        {cert.category === "Professional" ? (
                          <BadgeCheck size={13} />
                        ) : (
                          <GraduationCap size={13} />
                        )}
                        {cert.category}
                      </span>
                      <h3>{cert.title}</h3>
                    </span>
                  </span>

                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-meta">{cert.meta}</span>
                  <span className="cert-link">view certificate ↗</span>
                </span>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>

        {/* phone: dots under the swipe rail */}
        <div className="cert-dots" aria-hidden="true">
          {visible.map((cert, i) => (
            <span key={cert.title} className={i === slide ? "is-on" : ""} />
          ))}
        </div>
      </div>

      <style>{`
        .cert-section {
          width: 100%;
          box-sizing: border-box;
          padding: 1.25rem 1.5rem;
          background: #05080a;
          overflow: hidden;
        }
        .cert-section *, .cert-section *::before, .cert-section *::after { box-sizing: border-box; }
        .cert-container { max-width: 1000px; margin: 0 auto; width: 100%; }

        .cert-heading { margin-bottom: 1.5rem; }
        .cert-heading h2 { margin: 0; color: #fff; font-size: 2.25rem; font-weight: 800; }
        .cert-heading p { margin: 0.5rem 0 0; color: #9ca3af; font-size: 0.95rem; }

        .cert-tabs { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 1.75rem; }
        .cert-tab {
          padding: 0.45rem 1rem;
          color: #9ca3af;
          font-size: 0.85rem;
          font-weight: 600;
          border: 1px solid rgba(0,245,212,0.2);
          border-radius: 9999px;
          background: rgba(11,21,20,0.7);
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .cert-tab span { margin-left: 0.4rem; opacity: 0.7; }
        .cert-tab.is-on {
          color: #05080a;
          border-color: transparent;
          background: linear-gradient(90deg, #00F5D4, #8b5cf6);
        }

        /* ---------- laptop: grid ---------- */
        .cert-rail {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
          gap: 1.5rem;
        }
        .cert-card {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          text-decoration: none;
          background: #0b1514;
          border: 1px solid rgba(0,245,212,0.15);
          border-radius: 0.75rem;
          box-shadow: 0 0 15px rgba(0,245,212,0.06);
          transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
        }
        .cert-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0,245,212,0.6);
          box-shadow: 0 0 25px rgba(0,245,212,0.2);
        }
        .cert-cover { display: none; }
        .cert-body { display: flex; flex-direction: column; gap: 0.9rem; flex: 1; padding: 1.4rem 1.5rem; }
        .cert-head { display: flex; align-items: flex-start; gap: 1rem; }
        .cert-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 44px;
          height: 44px;
          color: #00F5D4;
          font-family: monospace;
          font-size: 0.8rem;
          font-weight: 700;
          border-radius: 50%;
          background: rgba(0,245,212,0.08);
          border: 1px solid rgba(0,245,212,0.4);
          overflow: hidden;
        }
        .cert-badge.has-img { border-radius: 0.4rem; border: none; background: transparent; }
        .cert-badge img { width: 100%; height: 100%; object-fit: contain; }
        .cert-titles { display: flex; flex-direction: column; min-width: 0; }
        .cert-kind {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          margin-bottom: 0.35rem;
          font-family: monospace;
          font-size: 0.68rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        .cert-kind.is-pro { color: #00F5D4; }
        .cert-kind.is-train { color: #a78bfa; }
        .cert-titles h3 { margin: 0; color: #fff; font-size: 1.05rem; font-weight: 700; line-height: 1.3; }
        .cert-issuer { color: #d1d5db; font-size: 0.85rem; }
        .cert-meta { margin-top: -0.6rem; color: #6b7280; font-family: monospace; font-size: 0.78rem; }
        .cert-link {
          margin-top: auto;
          color: #00F5D4;
          font-family: monospace;
          font-size: 0.8rem;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .cert-dots { display: none; }

        /* ---------- phone: swipe rail of certificate cards ---------- */
        @media (max-width: 640px) {
          .cert-section { padding: 1.25rem 1.1rem; }
          .cert-heading h2 { font-size: 1.9rem; }
          .cert-tabs { margin-bottom: 1.1rem; }

          .cert-rail {
            display: flex;
            gap: 1rem;
            margin: 0 -1.1rem;
            padding: 0.25rem 1.1rem 0.5rem;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-padding: 0 1.1rem;
            scrollbar-width: none;
          }
          .cert-rail::-webkit-scrollbar { display: none; }
          .cert-card {
            flex: 0 0 80%;
            scroll-snap-align: start;
            box-shadow: 0 10px 28px rgba(0,0,0,0.3);
          }
          .cert-card:hover { transform: none; }

          .cert-cover {
            position: relative;
            display: block;
            height: 130px;
            overflow: hidden;
            background: #101a19;
          }
          .cert-cover img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: top center;
            opacity: 0.9;
          }
          .cert-cover-fade {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, transparent 45%, #0b1514 100%);
          }
          .cert-tag {
            position: absolute;
            top: 0.6rem;
            left: 0.6rem;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            padding: 0.25rem 0.6rem;
            font-family: monospace;
            font-size: 0.64rem;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            border-radius: 9999px;
            background: rgba(5,8,10,0.85);
            border: 1px solid currentColor;
          }
          .cert-tag.is-pro { color: #00F5D4; }
          .cert-tag.is-train { color: #a78bfa; }

          .cert-body { gap: 0.6rem; padding: 1rem 1.1rem 1.1rem; }
          .cert-badge { display: none; }
          .cert-kind { display: none; }
          .cert-titles h3 { font-size: 1rem; }
          .cert-meta { margin-top: 0; }

          .cert-dots { display: flex; justify-content: center; gap: 0.45rem; margin-top: 0.4rem; }
          .cert-dots span {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: rgba(0,245,212,0.2);
            transition: all 0.25s ease;
          }
          .cert-dots span.is-on { width: 22px; border-radius: 9999px; background: #00F5D4; }
        }
      `}</style>
    </section>
  );
};

export default Certifications;
