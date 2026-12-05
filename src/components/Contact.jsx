import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, Download, Send, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Resume from "../assets/ArpitaTandon(Resume).pdf";

const contactInfo = [
  {
    label: "Email",
    value: "arpita.tandon.ds@gmail.com",
    href: "mailto:arpita.tandon.ds@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/arpita-tandon-31b3b7267",
    href: "https://www.linkedin.com/in/arpita-tandon-31b3b7267/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    value: "github.com/arpitatandon-ds",
    href: "https://github.com/arpitatandon-ds",
    icon: FaGithub,
  },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    setIsSending(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          title: `Portfolio message from ${form.name.trim()}`,
          time: new Date().toLocaleString(),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error details:", {
        status: error?.status,
        text: error?.text,
        message: error?.message,
      });

      setStatus(
        `Email error (${error?.status || "unknown"}): ${
          error?.text || error?.message || "Unknown error"
        }`
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-glow" />

      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="contact-eyebrow">Get in touch</p>
          <h2>
            Let's build something{" "}
            <span className="contact-gradient">together</span>
          </h2>
          <p className="contact-description">
            I'm open to AI, data and backend roles. Have an opportunity, a
            project idea, or just want to say hello? Send me a message.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="contact-links">
              {contactInfo.map(({ label, value, href, icon: Icon }) => {
                const external = href.startsWith("http");
                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="contact-link"
                  >
                    <span className="contact-link-icon">
                      <Icon size={20} />
                    </span>
                    <span className="contact-link-text">
                      <strong>{label}</strong>
                      <span>{value}</span>
                    </span>
                    <ArrowUpRight size={18} className="contact-arrow" />
                  </a>
                );
              })}
            </div>

            <a
              className="contact-resume"
              href={Resume}
              download="Arpita-Tandon-Resume.pdf"
            >
              <Download size={18} /> Download Resume
            </a>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>Send a message</h3>

            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                maxLength={100}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Your email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength={254}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about it..."
                value={form.message}
                onChange={handleChange}
                rows={5}
                maxLength={5000}
                required
              />
            </div>

            {status === "success" && (
              <p className="contact-status success" role="status">
                Message sent successfully! Thank you for reaching out.
              </p>
            )}

            {status && status !== "success" && (
              <p className="contact-status error" role="alert">
                {status}
              </p>
            )}

            <button className="contact-submit" type="submit" disabled={isSending}>
              {isSending ? (
                "Sending..."
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>

      <style>{`
        .contact-section {
          position: relative;
          width: 100%;
          box-sizing: border-box;
          padding: clamp(2.5rem, 5vw, 4rem) 1.5rem 5rem;
          background: #05080a;
          color: #e5e7eb;
          overflow: hidden;
        }
        .contact-section *, .contact-section *::before, .contact-section *::after { box-sizing: border-box; }
        .contact-glow {
          position: absolute;
          left: 50%;
          top: -6rem;
          width: 44rem;
          height: 26rem;
          max-width: 120vw;
          transform: translateX(-50%);
          background: radial-gradient(ellipse, rgba(0,245,212,0.9), transparent 68%);
          opacity: 0.07;
          pointer-events: none;
        }
        .contact-container { position: relative; width: 100%; max-width: 1100px; margin: 0 auto; }

        .contact-heading { max-width: 640px; margin: 0 auto 2.75rem; text-align: center; }
        .contact-eyebrow {
          margin: 0 0 0.6rem;
          color: #00F5D4;
          font-family: monospace;
          font-size: 0.8rem;
          letter-spacing: 0.28em;
          text-transform: uppercase;
        }
        .contact-heading h2 {
          margin: 0;
          color: #fff;
          font-size: clamp(1.9rem, 4.5vw, 2.7rem);
          font-weight: 800;
          line-height: 1.2;
        }
        .contact-gradient {
          background: linear-gradient(90deg, #00F5D4, #8b5cf6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .contact-description {
          margin: 1rem 0 0;
          color: #9ca3af;
          font-size: 0.98rem;
          line-height: 1.8;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
          align-items: start;
          gap: clamp(1.5rem, 4vw, 3rem);
        }
        .contact-info, .contact-form { min-width: 0; }

        /* link cards */
        .contact-links { display: flex; flex-direction: column; gap: 0.85rem; }
        .contact-link {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          padding: 0.95rem 1.1rem;
          color: #e5e7eb;
          text-decoration: none;
          border: 1px solid rgba(0,245,212,0.15);
          border-radius: 14px;
          background: linear-gradient(145deg, #0b1514, #080d0d);
          transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }
        .contact-link:hover {
          transform: translateY(-3px);
          border-color: rgba(0,245,212,0.55);
          box-shadow: 0 10px 26px rgba(0,245,212,0.08);
        }
        .contact-link-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 42px;
          height: 42px;
          color: #00f5d4;
          border-radius: 12px;
          background: rgba(0,245,212,0.08);
          border: 1px solid rgba(0,245,212,0.25);
        }
        .contact-link-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
        .contact-link-text strong { color: #fff; font-size: 0.92rem; font-weight: 600; }
        .contact-link-text span {
          color: #9ca3af;
          font-size: 0.8rem;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .contact-arrow { flex-shrink: 0; color: #00f5d4; opacity: 0.6; transition: transform 0.25s ease, opacity 0.25s ease; }
        .contact-link:hover .contact-arrow { transform: translate(2px, -2px); opacity: 1; }

        .contact-resume {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          width: 100%;
          margin-top: 1.1rem;
          padding: 0.9rem 1.2rem;
          color: #00f5d4;
          font-size: 0.92rem;
          font-weight: 600;
          text-decoration: none;
          border: 1px dashed rgba(0,245,212,0.4);
          border-radius: 14px;
          transition: background 0.25s ease, border-color 0.25s ease;
        }
        .contact-resume:hover { background: rgba(0,245,212,0.07); border-color: #00f5d4; }

        /* form */
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
          padding: 1.6rem;
          border: 1px solid rgba(0,245,212,0.2);
          border-radius: 18px;
          background:
            radial-gradient(ellipse at 100% 0%, rgba(139,92,246,0.1), transparent 55%),
            linear-gradient(145deg, #0b1514, #080d0d);
          box-shadow: 0 0 40px rgba(0,245,212,0.06);
        }
        .contact-form h3 { margin: 0; color: #fff; font-size: 1.2rem; font-weight: 700; }
        .contact-field { display: flex; flex-direction: column; gap: 0.45rem; }
        .contact-field label { color: #d1d5db; font-size: 0.85rem; font-weight: 500; }
        .contact-field input, .contact-field textarea {
          width: 100%;
          min-width: 0;
          padding: 0.85rem 1rem;
          color: #e5e7eb;
          font-family: inherit;
          font-size: 0.95rem;
          border: 1px solid rgba(0,245,212,0.2);
          border-radius: 0.7rem;
          background: #070d0d;
          outline: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .contact-field textarea { resize: vertical; min-height: 120px; }
        .contact-field input::placeholder, .contact-field textarea::placeholder { color: #6b7280; }
        .contact-field input:focus, .contact-field textarea:focus {
          border-color: #00F5D4;
          box-shadow: 0 0 14px rgba(0,245,212,0.15);
        }

        .contact-status { margin: 0; padding: 0.7rem 0.9rem; font-size: 0.88rem; border-radius: 0.6rem; }
        .contact-status.success { color: #6ee7b7; background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.3); }
        .contact-status.error { color: #fca5a5; background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); }

        .contact-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.95rem 1.4rem;
          color: #05080a;
          font-size: 0.95rem;
          font-weight: 700;
          border: none;
          border-radius: 9999px;
          background: linear-gradient(90deg, #00F5D4, #8b5cf6);
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
        }
        .contact-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 0 26px rgba(0,245,212,0.35);
        }
        .contact-submit:disabled { opacity: 0.6; cursor: not-allowed; }

        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: minmax(0, 1fr); }
        }
        @media (max-width: 520px) {
          .contact-form { padding: 1.2rem; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
