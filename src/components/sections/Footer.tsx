export default function Footer() {
  const hands = ["👏", "👏", "👏", "👏", "👏"];

  return (
    <footer
      role="contentinfo"
      style={{
        position: "relative",
        padding: "80px clamp(20px,5vw,80px) 44px",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Curtain top fade */}
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 220, background: "linear-gradient(to bottom,rgba(106,16,52,0.2),transparent)", pointerEvents: "none" }} />
      {/* Stripe texture */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "repeating-linear-gradient(to bottom,transparent,transparent 58px,rgba(106,16,52,0.04) 58px,rgba(106,16,52,0.04) 59px)" }} />

      <div style={{ position: "relative", zIndex: 2 }}>
        {/* Standing ovation */}
        <div aria-label="Standing ovation" style={{ fontSize: 26, display: "flex", gap: 8, justifyContent: "center", marginBottom: 32, flexWrap: "wrap" }}>
          {hands.map((h, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="ovation-hand"
              style={{ animationDelay: `${i * 0.18}s` }}
            >
              {h}
            </span>
          ))}
        </div>

        <h2 style={{
          fontFamily: "var(--font-cinzel)", fontSize: "clamp(26px,5vw,58px)", fontWeight: 700,
          background: "linear-gradient(135deg,var(--highlight),var(--accent1))",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          marginBottom: 8,
        }}>
          Thank You For Watching.
        </h2>
        <p style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(18px,3vw,30px)", color: "var(--muted)", fontStyle: "italic", marginBottom: 8 }}>
          — The End —
        </p>
        <p style={{ fontSize: 12, letterSpacing: "0.35em", color: "var(--accent1)", textTransform: "uppercase", marginBottom: 44 }}>
          But this is only the beginning.
        </p>

        <div style={{ width: 60, height: 1, margin: "0 auto 24px", background: "linear-gradient(to right,transparent,rgba(245,198,91,0.4),transparent)" }} />
        <p style={{ fontFamily: "var(--font-cinzel)", fontSize: 13, letterSpacing: "0.22em", color: "var(--muted)", marginBottom: 8 }}>
          Hema Supriya T &nbsp;·&nbsp; Software Engineer &nbsp;·&nbsp; 2024
        </p>
        <p style={{ fontSize: 11, color: "rgba(170,178,197,0.35)", letterSpacing: "0.12em" }}>
          Crafted with passion &amp; ambition &nbsp;·&nbsp; Tiruppur, Tamil Nadu
        </p>
      </div>
    </footer>
  );
}
