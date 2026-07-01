"use client";

import { useEffect, useRef, useState } from "react";

interface IntroSceneProps {
  onComplete: () => void;
}

export default function IntroScene({ onComplete }: IntroSceneProps) {
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [nameVisible, setNameVisible] = useState(false);
  const [textFading, setTextFading] = useState(false);
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setTextFading(true), 7200);
    const t2 = setTimeout(() => setCurtainsOpen(true), 7600);
    const t3 = setTimeout(() => setNameVisible(true), 9400);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  const handleSkip = () => {
    if (introRef.current) {
      introRef.current.style.transition = "opacity 0.8s ease";
      introRef.current.style.opacity = "0";
      setTimeout(onComplete, 820);
    }
  };

  return (
    <div
      ref={introRef}
      className="intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Theatre introduction"
    >
      <button
        onClick={handleSkip}
        aria-label="Skip intro"
        style={{
          position: "absolute", top: 24, right: 24,
          background: "transparent",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "var(--muted)", padding: "8px 18px",
          borderRadius: 3, fontFamily: "var(--font-inter)",
          fontSize: 12, letterSpacing: "0.1em",
          cursor: "none", transition: "all 0.3s", zIndex: 10,
        }}
        onMouseEnter={(e) => {
          (e.target as HTMLButtonElement).style.borderColor = "var(--accent1)";
          (e.target as HTMLButtonElement).style.color = "var(--accent1)";
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.2)";
          (e.target as HTMLButtonElement).style.color = "var(--muted)";
        }}
      >
        Skip Intro ›
      </button>

      <div className="spotlight-cone" aria-hidden="true" />
      <div className="smoke-layer" aria-hidden="true" />

      {/* Curtain rod */}
      <div className="curtain-rod" aria-hidden="true">
        <div className="curtain-finial" style={{ left: -8 }} />
        <div className="curtain-finial" style={{ right: -8 }} />
      </div>

      {/* Intro text */}
      <div
        aria-live="polite"
        style={{
          fontFamily: "var(--font-cinzel)",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
          opacity: textFading ? 0 : 1,
          transition: "opacity 0.5s",
        }}
      >
        <p style={{
          fontSize: "clamp(13px,1.8vw,17px)", letterSpacing: "0.4em",
          color: "var(--muted)", opacity: 0,
          animation: "fadeSlideUp 0.9s 2.8s forwards",
        }}>
          Ladies and Gentlemen…
        </p>
        <h1 style={{
          fontSize: "clamp(26px,5vw,54px)", fontWeight: 700,
          letterSpacing: "0.06em", margin: "0.5em 0 0.3em",
          background: "linear-gradient(135deg,var(--highlight),var(--accent1))",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text", opacity: 0,
          animation: "fadeSlideUp 1s 4.2s forwards",
        }}>
          Welcome to The Grand Theatre
        </h1>
        <p style={{
          fontSize: "clamp(11px,1.4vw,14px)", letterSpacing: "0.5em",
          color: "var(--muted)", textTransform: "uppercase",
          opacity: 0, animation: "fadeSlideUp 0.7s 5.4s forwards",
        }}>
          Curtains rise · Spotlights on
        </p>
      </div>

      {/* Curtains */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute", inset: 0,
          display: "flex", pointerEvents: "none", zIndex: 3,
          opacity: 0, animation: "curtainAppear 0.4s 6.2s forwards",
        }}
      >
        <div
          className="curtain-panel"
          style={{
            borderRight: "2px solid rgba(245,198,91,0.12)",
            boxShadow: "inset -20px 0 40px rgba(0,0,0,0.4)",
            transform: curtainsOpen ? "translateX(-102%)" : "none",
          }}
        />
        <div
          className="curtain-panel"
          style={{
            borderLeft: "2px solid rgba(245,198,91,0.12)",
            boxShadow: "inset 20px 0 40px rgba(0,0,0,0.4)",
            transform: curtainsOpen ? "translateX(102%)" : "none",
          }}
        />
      </div>

      {/* Name reveal */}
      <div
        aria-hidden={!nameVisible}
        style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          zIndex: 2, opacity: nameVisible ? 1 : 0,
          transition: "opacity 1.4s 0.6s",
        }}
      >
        <p style={{
          fontFamily: "var(--font-cinzel)", fontSize: "clamp(10px,1.3vw,13px)",
          letterSpacing: "0.6em", color: "var(--accent2)",
          textTransform: "uppercase", marginBottom: 16,
        }}>
          Tonight's Feature Presentation
        </p>
        <h2 style={{
          fontFamily: "var(--font-cinzel)",
          fontSize: "clamp(40px,9vw,108px)", fontWeight: 900,
          letterSpacing: "0.12em", lineHeight: 0.95, textAlign: "center",
          background: "linear-gradient(135deg,#fff 0%,var(--highlight) 45%,var(--accent1) 90%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          filter: "drop-shadow(0 0 50px rgba(245,198,91,0.3))",
        }}>
          HEMA<br />SUPRIYA T
        </h2>
        <p style={{
          fontFamily: "var(--font-cormorant)", fontSize: "clamp(15px,2.5vw,26px)",
          color: "var(--muted)", fontStyle: "italic",
          letterSpacing: "0.08em", margin: "0.5em 0 0.3em",
        }}>
          Full Stack Software Engineer
        </p>
        <p style={{
          fontFamily: "var(--font-cinzel)", fontSize: "clamp(9px,1.1vw,12px)",
          letterSpacing: "0.5em", color: "var(--accent1)",
          textTransform: "uppercase", marginBottom: 40,
        }}>
          The Story of My Journey
        </p>
        <div style={{
          width: 140, height: 1, marginBottom: 36,
          background: "linear-gradient(to right,transparent,var(--highlight),transparent)",
        }} />
        <button
          onClick={handleSkip}
          style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: "linear-gradient(135deg,var(--curtain),#b0174a)",
            border: "1px solid var(--accent1)", color: "var(--text)",
            padding: "15px 38px", borderRadius: 3,
            fontFamily: "var(--font-cinzel)", fontSize: 13,
            letterSpacing: "0.22em", textTransform: "uppercase",
            cursor: "none", transition: "all 0.4s",
            boxShadow: "0 0 35px var(--glow1), inset 0 1px 0 rgba(255,255,255,0.12)",
          }}
          aria-label="Begin the portfolio experience"
        >
          🎟 &nbsp;Begin The Show
        </button>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes curtainAppear { to { opacity: 1; } }
      `}</style>
    </div>
  );
}
