"use client";

import { useEffect, useRef } from "react";
import { TIMELINE } from "@/lib/data";

export default function MainStage() {
  const spotRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const spot = spotRef.current;
    if (!section || !spot) return;
    const onMove = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      spot.style.background = `radial-gradient(circle 320px at ${e.clientX - r.left}px ${e.clientY - r.top}px,rgba(245,198,91,0.065) 0%,transparent 70%)`;
    };
    const onLeave = () => { spot.style.background = ""; };
    section.addEventListener("mousemove", onMove, { passive: true });
    section.addEventListener("mouseleave", onLeave);
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="main-stage"
      aria-label="Main Stage — About Me"
      style={{
        padding: "110px clamp(20px,5vw,80px)",
        position: "relative",
        overflow: "hidden",
        background: `
          radial-gradient(ellipse 55% 65% at 50% 50%,rgba(16,23,34,.7) 0%,var(--bg) 80%),
          var(--bg)
        `,
      }}
    >
      <div ref={spotRef} id="stage-spotlight" aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1, transition: "background 0.08s" }} />
      <div className="theatre-grid-bg" aria-hidden="true" />

      <div style={{ maxWidth: 1220, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80, alignItems: "start", position: "relative", zIndex: 2 }}
        className="stage-grid-responsive">

        {/* Visual */}
        <div className="reveal-left" style={{ display: "flex", justifyContent: "center" }}>
          <div
            className="stage-frame"
            style={{ width: "min(320px,80vw)", aspectRatio: "3/4", position: "relative" }}
          >
            <img
              src="/photo.jpg"
              alt="Hema Supriya T"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            {/* Corner brackets */}
            {[["tl","2px 0 0 2px","10px","10px","auto","auto"],["tr","2px 2px 0 0","10px","auto","10px","auto"],["bl","0 0 2px 2px","auto","10px","auto","10px"],["br","0 2px 2px 0","auto","auto","10px","10px"]].map(([id, bw, top, left, right, bottom]) => (
              <div key={id} aria-hidden="true" style={{
                position: "absolute", width: 18, height: 18,
                borderColor: "var(--highlight)", borderStyle: "solid",
                borderWidth: bw, top, left, right, bottom,
              }} />
            ))}
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="reveal" style={{ fontFamily: "var(--font-cinzel)", fontSize: 11, letterSpacing: "0.5em", color: "var(--accent1)", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <span style={{ display: "block", width: 32, height: 1, background: "var(--accent1)", flexShrink: 0 }} />
            🎭 Main Stage
          </p>
          <h2 className="reveal rd1" style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(30px,5.5vw,60px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "0.03em", marginBottom: 18 }}>
            Tonight's Lead<br />Performer
          </h2>
          <div className="reveal rd1" style={{ width: 80, height: 2, marginBottom: 52, background: "linear-gradient(to right,var(--accent1),var(--accent2),transparent)" }} />

          <p className="reveal rd2" style={{ fontFamily: "var(--font-cinzel)", fontSize: 10, letterSpacing: "0.5em", color: "var(--highlight)", textTransform: "uppercase", marginBottom: 10 }}>
            About The Artist
          </p>
          <p className="reveal rd2" style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(16px,2.4vw,20px)", lineHeight: 1.75, color: "var(--muted)", marginBottom: 22, fontStyle: "italic" }}>
            "A Computer Science student weaving Java, JavaScript, Node.js and MongoDB into scalable, beautiful web applications — passionate about solving real problems."
          </p>
          <p className="reveal rd3" style={{ fontSize: 14, lineHeight: 1.82, color: "var(--muted)", marginBottom: 28 }}>
            Based in Tiruppur, Tamil Nadu, I am pursuing my B.E. in Computer Science Engineering at Dr. N.G.P Institute of Technology with a 7.9 CGPA. I thrive on building things that matter — from smart GPS border monitoring systems to AI-assisted healthcare platforms.
          </p>

          {/* Stats */}
          <div className="reveal rd3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 32 }}>
            {[["7.9","CGPA"],["4+","Projects"],["2027","Graduating"]].map(([num, lbl]) => (
              <div key={lbl} style={{ background: "var(--card)", border: "1px solid rgba(245,198,91,.1)", borderRadius: 4, padding: "16px 12px", textAlign: "center", transition: "all 0.35s", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(245,198,91,.3)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px var(--glow3)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(245,198,91,.1)"; (e.currentTarget as HTMLDivElement).style.boxShadow = ""; (e.currentTarget as HTMLDivElement).style.transform = ""; }}
              >
                <div style={{ fontFamily: "var(--font-cinzel)", fontSize: 26, fontWeight: 700, background: "linear-gradient(135deg,var(--highlight),var(--accent1))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{num}</div>
                <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", marginTop: 4 }}>{lbl}</div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="reveal rd4" style={{ position: "relative", paddingLeft: 28 }}>
            <div className="timeline-line" />
            {TIMELINE.map((item, i) => (
              <div key={i} style={{ position: "relative", marginBottom: i < TIMELINE.length - 1 ? 28 : 0, paddingBottom: i < TIMELINE.length - 1 ? 28 : 0, borderBottom: i < TIMELINE.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none" }}>
                <div style={{ position: "absolute", left: -32, top: 5, width: 9, height: 9, borderRadius: "50%", background: item.color, boxShadow: `0 0 12px ${item.color}` }} />
                <p style={{ fontSize: 10, letterSpacing: "0.3em", color: "var(--accent2)", textTransform: "uppercase", marginBottom: 5 }}>{item.year}</p>
                <p style={{ fontFamily: "var(--font-cinzel)", fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 3 }}>{item.title}</p>
                <p style={{ fontSize: 12, color: "var(--highlight)", letterSpacing: "0.08em", marginBottom: 6 }}>{item.org}</p>
                <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stage-grid-responsive { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
