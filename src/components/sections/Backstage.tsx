"use client";

import { useState } from "react";
import { CONTACT_LINKS } from "@/lib/data";

export default function Backstage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSent(true);
      setSending(false);
      (e.target as HTMLFormElement).reset();
    }, 1200);
  };

  const bulbs = Array.from({ length: 8 }, (_, i) => i % 2 === 0 ? "gold" : "pink");

  return (
    <section
      id="backstage"
      aria-label="Backstage — Contact"
      style={{
        padding: "110px clamp(20px,5vw,80px)",
        position: "relative",
        overflow: "hidden",
        background: `
          radial-gradient(ellipse 50% 65% at 80% 50%,rgba(106,16,52,.22) 0%,transparent 65%),
          var(--bg)
        `,
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "start" }} className="backstage-grid-responsive">

        {/* Left: info */}
        <div>
          <p className="reveal" style={{ fontFamily: "var(--font-cinzel)", fontSize: 11, letterSpacing: "0.5em", color: "var(--accent1)", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <span style={{ display: "block", width: 32, height: 1, background: "var(--accent1)", flexShrink: 0 }} />
            🎤 Backstage
          </p>
          <h2 className="reveal rd1" style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(30px,5.5vw,60px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "0.03em", marginBottom: 18 }}>
            Let's Write The<br />Next Act Together
          </h2>
          <div className="reveal rd1" style={{ width: 80, height: 2, marginBottom: 52, background: "linear-gradient(to right,var(--accent1),var(--accent2),transparent)" }} />

          {/* Mirror bulbs */}
          <div className="reveal rd2" aria-hidden="true" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 28 }}>
            {bulbs.map((type, i) => (
              <div
                key={i}
                className={`mirror-bulb ${type}`}
                style={{ animationDelay: `${i * 0.25}s` }}
              />
            ))}
          </div>

          <p className="reveal rd2" style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(20px,3.5vw,40px)", lineHeight: 1.35, color: "var(--text)", marginBottom: 38, fontStyle: "italic" }}>
            Let's create the<br />
            <strong style={{ background: "linear-gradient(135deg,var(--highlight),var(--accent1))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontStyle: "normal" }}>
              next blockbuster
            </strong>
            <br />together.
          </p>

          {/* Contact links */}
          <div className="reveal rd3" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="contact-link-item"
                aria-label={`${link.label}: ${link.value}`}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{ cursor: "none" }}
              >
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: link.iconStyle === "cyan" && link.icon === "in" ? 12 : 15,
                  fontWeight: 700, flexShrink: 0,
                  background: link.iconStyle === "pink" ? "rgba(255,79,135,0.14)" : link.iconStyle === "cyan" ? "rgba(0,217,255,0.14)" : "rgba(245,198,91,0.14)",
                }}>
                  {link.icon}
                </div>
                <div>
                  <div style={{ fontSize: "9.5px", letterSpacing: "0.22em", color: "var(--muted)", textTransform: "uppercase" }}>{link.label}</div>
                  <div style={{ fontSize: 13, color: "var(--text)", marginTop: 2, wordBreak: "break-all" }}>{link.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="reveal rd2">
          <form onSubmit={handleSubmit} aria-label="Send a message" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { id: "fname", label: "Your Name", type: "text", placeholder: "Jane Smith", autocomplete: "name" },
              { id: "femail", label: "Your Email", type: "email", placeholder: "jane@company.com", autocomplete: "email" },
              { id: "fsubject", label: "Subject", type: "text", placeholder: "Internship / Collaboration / Opportunity", autocomplete: "off" },
            ].map((field) => (
              <div key={field.id} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <label htmlFor={field.id} style={{ fontSize: "9.5px", letterSpacing: "0.3em", color: "var(--muted)", textTransform: "uppercase" }}>
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  className="form-input"
                  placeholder={field.placeholder}
                  autoComplete={field.autocomplete}
                  required={field.id !== "fsubject"}
                />
              </div>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <label htmlFor="fmessage" style={{ fontSize: "9.5px", letterSpacing: "0.3em", color: "var(--muted)", textTransform: "uppercase" }}>Message</label>
              <textarea
                id="fmessage"
                className="form-textarea"
                placeholder="Tell me about your project or opportunity…"
                required
                style={{ height: 115 }}
              />
            </div>
            <button
              type="submit"
              disabled={sending || sent}
              style={{
                background: "linear-gradient(135deg,var(--curtain),#b0174a)",
                border: "1px solid var(--accent1)", color: "var(--text)",
                padding: "14px 32px", borderRadius: 3,
                fontFamily: "var(--font-cinzel)", fontSize: 12,
                letterSpacing: "0.22em", textTransform: "uppercase",
                cursor: "none", transition: "all 0.4s",
                boxShadow: "0 0 30px var(--glow1)",
                alignSelf: "flex-start",
                opacity: (sending || sent) ? 0.7 : 1,
              }}
            >
              {sent ? "✓ Sent!" : sending ? "Sending…" : "🎬 \u00A0Send Message"}
            </button>
            {sent && (
              <div
                role="status"
                aria-live="polite"
                style={{
                  color: "var(--accent2)", fontSize: 13, marginTop: 8,
                  padding: 12, background: "rgba(0,217,255,0.06)",
                  border: "1px solid rgba(0,217,255,0.2)", borderRadius: 3, textAlign: "center",
                }}
              >
                ✦ &nbsp;Message sent! I'll be in touch soon.
              </div>
            )}
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .backstage-grid-responsive { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
