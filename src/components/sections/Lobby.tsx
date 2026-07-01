"use client";

import { useEffect } from "react";

export default function Lobby() {
  useEffect(() => {
    // Ambient rings
    const lobby = document.getElementById("lobby");
    if (!lobby) return;
    const rings = [
      [380, "rgba(255,79,135,1)", 0],
      [580, "rgba(0,217,255,1)", 1.4],
      [800, "rgba(245,198,91,1)", 2.8],
      [1040, "rgba(255,79,135,1)", 4.2],
    ] as const;
    const created: HTMLDivElement[] = [];
    rings.forEach(([sz, col, delay]) => {
      const r = document.createElement("div");
      r.className = "lobby-ring";
      r.setAttribute("aria-hidden", "true");
      r.style.cssText = `width:${sz}px;height:${sz}px;border-color:${col};animation-delay:${delay}s;`;
      lobby.appendChild(r);
      created.push(r);
    });

    // Parallax
    const name = document.querySelector<HTMLElement>(".lobby-name");
    const role = document.querySelector<HTMLElement>(".lobby-role");
    const onScroll = () => {
      const s = window.scrollY;
      if (name) name.style.transform = `translateY(${s * 0.16}px)`;
      if (role) role.style.transform = `translateY(${s * 0.09}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      created.forEach((r) => r.remove());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleClick = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 68, behavior: "smooth" });
    }
  };

  return (
    <section
      id="lobby"
      aria-label="Lobby — Welcome"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        paddingTop: 120,
        padding: "120px clamp(20px,5vw,80px) 100px",
        position: "relative",
        overflow: "hidden",
        background: `
          radial-gradient(ellipse 65% 55% at 50% -5%,rgba(106,16,52,.4) 0%,transparent 70%),
          radial-gradient(ellipse 35% 25% at 85% 85%,rgba(0,217,255,.05) 0%,transparent 60%),
          radial-gradient(ellipse 30% 20% at 15% 75%,rgba(255,79,135,.04) 0%,transparent 60%),
          #08090D
        `,
      }}
    >
      {/* Architecture SVG */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }}>
        <svg viewBox="0 0 1200 700" fill="none" style={{ width: "100%", height: "100%", opacity: 0.028 }}>
          <path d="M600 0 C600 0 180 320 180 700" stroke="white" strokeWidth="1" />
          <path d="M600 0 C600 0 1020 320 1020 700" stroke="white" strokeWidth="1" />
          <path d="M0 420 Q600 180 1200 420" stroke="white" strokeWidth="1" />
          <ellipse cx="600" cy="360" rx="520" ry="260" stroke="white" strokeWidth=".5" />
          <ellipse cx="600" cy="360" rx="360" ry="185" stroke="white" strokeWidth=".5" />
          <ellipse cx="600" cy="360" rx="200" ry="110" stroke="white" strokeWidth=".5" />
        </svg>
      </div>

      {/* Stage lights */}
      <div className="stage-light pink" aria-hidden="true" style={{ left: "20%" }} />
      <div className="stage-light cyan" aria-hidden="true" style={{ left: "60%" }} />
      <div className="stage-light gold" aria-hidden="true" style={{ left: "40%" }} />

      <div style={{ position: "relative", zIndex: 2, maxWidth: 940, margin: "0 auto", width: "100%" }}>
        <p
          className="lobby-greeting reveal"
          style={{
            fontFamily: "var(--font-cinzel)", fontSize: "clamp(10px,1.4vw,13px)",
            letterSpacing: "0.55em", color: "var(--accent2)",
            textTransform: "uppercase", marginBottom: 22,
          }}
        >
          Tonight's Lead Performer
        </p>
        <h1
          className="lobby-name reveal rd1"
          style={{
            fontFamily: "var(--font-cinzel)",
            fontSize: "clamp(50px,11vw,128px)", fontWeight: 900,
            lineHeight: 0.92, letterSpacing: "0.06em",
            background: "linear-gradient(140deg,#fff 0%,var(--highlight) 38%,var(--accent1) 75%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 70px rgba(245,198,91,0.22))",
            marginBottom: 18,
          }}
        >
          HEMA<br />SUPRIYA T
        </h1>
        <p
          className="lobby-role reveal rd2"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(18px,3.2vw,36px)",
            color: "var(--muted)", fontStyle: "italic",
            letterSpacing: "0.06em", marginBottom: 12,
          }}
        >
          Full Stack Software Engineer
        </p>
        <p
          className="reveal rd3"
          style={{
            fontSize: "clamp(10px,1.3vw,13px)", letterSpacing: "0.35em",
            color: "var(--accent1)", textTransform: "uppercase", marginBottom: 52,
          }}
        >
          Computer Science Engineering &nbsp;·&nbsp; Class of 2027
        </p>
        <div className="reveal rd4" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="#main-stage"
            onClick={handleClick("#main-stage")}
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
          >
            🎭 &nbsp;Explore My Journey
          </a>
          <a
            href="#backstage"
            onClick={handleClick("#backstage")}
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
            🎤 &nbsp;Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
