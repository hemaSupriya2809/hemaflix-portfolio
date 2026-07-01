export default function Playbill() {
  return (
    <section
      id="playbill"
      aria-label="Playbill — Resume"
      style={{
        padding: "110px clamp(20px,5vw,80px)",
        position: "relative",
        overflow: "hidden",
        background: `
          radial-gradient(ellipse 40% 50% at 30% 50%,rgba(0,217,255,.04) 0%,transparent 60%),
          var(--bg)
        `,
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
        <p className="reveal" style={{ fontFamily: "var(--font-cinzel)", fontSize: 11, letterSpacing: "0.5em", color: "var(--accent1)", textTransform: "uppercase", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ display: "block", width: 32, height: 1, background: "var(--accent1)", flexShrink: 0 }} />
          📖 Playbill
        </p>
        <h2 className="reveal rd1" style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(30px,5.5vw,60px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "0.03em", marginBottom: 18 }}>
          The Official<br />Playbill
        </h2>
        <div className="reveal rd1" style={{ width: 80, height: 2, margin: "0 auto 52px", background: "linear-gradient(to right,var(--accent1),var(--accent2),transparent)" }} />

        <div className="playbill-cover reveal rd2">
          {/* Corner ornaments */}
          {(["tl","tr","bl","br"] as const).map((pos) => (
            <span
              key={pos}
              aria-hidden="true"
              style={{
                position: "absolute",
                fontFamily: "var(--font-cinzel)", fontSize: 30,
                color: "rgba(245,198,91,0.12)",
                ...(pos === "tl" ? { top: 14, left: 18 } :
                   pos === "tr" ? { top: 14, right: 18 } :
                   pos === "bl" ? { bottom: 14, left: 18 } :
                   { bottom: 14, right: 18 }),
              }}
            >
              ✦
            </span>
          ))}

          <p style={{ fontFamily: "var(--font-cinzel)", fontSize: 10, letterSpacing: "0.55em", color: "var(--highlight)", textTransform: "uppercase", marginBottom: 14, position: "relative", zIndex: 2 }}>
            Season 2024 – 2027 &nbsp;·&nbsp; Edition I
          </p>
          <h3 style={{
            fontFamily: "var(--font-cinzel)", fontSize: "clamp(30px,5.5vw,64px)", fontWeight: 900,
            letterSpacing: "0.04em", lineHeight: 1.05,
            background: "linear-gradient(135deg,var(--highlight),var(--accent1))",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            marginBottom: 12, position: "relative", zIndex: 2,
          }}>
            HEMA SUPRIYA T
          </h3>
          <p style={{ fontFamily: "var(--font-cormorant)", fontSize: 19, color: "var(--muted)", fontStyle: "italic", marginBottom: 30, position: "relative", zIndex: 2 }}>
            Starring in "Full Stack Software Engineer"
          </p>

          {/* Rule */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0 28px", position: "relative", zIndex: 2 }}>
            <span style={{ flex: 1, height: 1, background: "linear-gradient(to right,transparent,rgba(245,198,91,.3),transparent)" }} />
            <span style={{ color: "var(--highlight)", fontSize: 16 }} aria-hidden="true">✦</span>
            <span style={{ flex: 1, height: 1, background: "linear-gradient(to right,transparent,rgba(245,198,91,.3),transparent)" }} />
          </div>

          <p style={{ fontFamily: "var(--font-cormorant)", fontSize: 16, color: "var(--muted)", fontStyle: "italic", marginBottom: 36, position: "relative", zIndex: 2, lineHeight: 1.7 }}>
            "Crafting scalable solutions with Java, Node.js, Express.js & MongoDB<br />
            — Building the web, one act at a time."
          </p>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", position: "relative", zIndex: 2 }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 9,
                background: "linear-gradient(135deg,var(--curtain),#b0174a)",
                border: "1px solid var(--accent1)", color: "var(--text)",
                padding: "14px 32px", borderRadius: 3,
                fontFamily: "var(--font-cinzel)", fontSize: 12,
                letterSpacing: "0.2em", textTransform: "uppercase",
                textDecoration: "none", cursor: "none", transition: "all 0.4s",
                boxShadow: "0 0 30px var(--glow1)",
              }}
              aria-label="View Resume PDF in new tab"
            >
              📄 &nbsp;View Resume
            </a>
            <a
              href="/resume.pdf"
              download="Hema_Supriya_T_Resume.pdf"
              aria-label="Download Resume PDF"
              style={{
                display: "inline-flex", alignItems: "center", gap: 9,
                background: "transparent",
                border: "1px solid rgba(0,217,255,0.4)", color: "var(--accent2)",
                padding: "14px 32px", borderRadius: 3,
                fontFamily: "var(--font-cinzel)", fontSize: 12,
                letterSpacing: "0.2em", textTransform: "uppercase",
                textDecoration: "none", cursor: "none", transition: "all 0.4s",
              }}
            >
              ⬇ &nbsp;Download Resume
            </a>
          </div>
        </div>

        <p className="reveal rd3" style={{ fontSize: 12, color: "var(--muted)", letterSpacing: "0.12em", marginTop: 36 }}>
          Email at{" "}
          <a href="mailto:hemasupriyat@gmail.com" style={{ color: "var(--accent1)", textDecoration: "none" }}>
            hemasupriyat@gmail.com
          </a>{" "}
          to request the full resume PDF.
        </p>
      </div>
    </section>
  );
}
