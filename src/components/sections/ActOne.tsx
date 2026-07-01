"use client";

import { useEffect, useRef } from "react";
import { SKILL_CATEGORIES, SKILL_BARS } from "@/lib/data";

export default function ActOne() {
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = barsRef.current;
    if (!section) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLDivElement>(".skill-bar-fill").forEach((fill) => {
              setTimeout(() => { fill.style.width = fill.dataset.pct + "%"; }, 180);
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="act1"
      aria-label="Act I — Skills"
      style={{
        padding: "110px clamp(20px,5vw,80px)",
        position: "relative",
        overflow: "hidden",
        background: `
          radial-gradient(ellipse 55% 40% at 15% 50%,rgba(0,217,255,.04) 0%,transparent 60%),
          radial-gradient(ellipse 40% 55% at 85% 30%,rgba(255,79,135,.04) 0%,transparent 60%),
          var(--bg)
        `,
      }}
    >
      <div style={{ maxWidth: 1220, margin: "0 auto" }}>
        <p className="reveal" style={{ fontFamily: "var(--font-cinzel)", fontSize: 11, letterSpacing: "0.5em", color: "var(--accent1)", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ display: "block", width: 32, height: 1, background: "var(--accent1)", flexShrink: 0 }} />
          ⭐ Act I
        </p>
        <h2 className="reveal rd1" style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(30px,5.5vw,60px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "0.03em", marginBottom: 18 }}>
          The Performer's<br />Arsenal
        </h2>
        <div className="reveal rd1" style={{ width: 80, height: 2, marginBottom: 52, background: "linear-gradient(to right,var(--accent1),var(--accent2),transparent)" }} />

        {/* Skill categories */}
        <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div key={cat.title} className={`reveal${idx > 0 ? ` rd${Math.min(idx, 5)}` : ""}`}>
              <p style={{
                fontFamily: "var(--font-cinzel)", fontSize: 12, letterSpacing: "0.3em",
                color: "var(--accent2)", textTransform: "uppercase", marginBottom: 18,
                display: "flex", alignItems: "center", gap: 12,
              }}>
                {cat.icon} &nbsp;{cat.title}
                <span style={{ flex: 1, height: 1, background: "linear-gradient(to right,rgba(0,217,255,.25),transparent)" }} />
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-chip"
                    tabIndex={0}
                    role="listitem"
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.color = "var(--text)";
                      el.style.borderColor = "rgba(0,217,255,0.4)";
                      el.style.transform = "translateY(-3px)";
                      el.style.boxShadow = "0 0 28px var(--glow2), 0 8px 20px rgba(0,0,0,0.25)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.color = "";
                      el.style.borderColor = "";
                      el.style.transform = "";
                      el.style.boxShadow = "";
                    }}
                  >
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent2)", boxShadow: "0 0 7px var(--accent2)", flexShrink: 0 }} />
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Skill bars */}
        <div ref={barsRef} className="reveal" style={{ marginTop: 60, maxWidth: 600 }}>
          <p style={{
            fontFamily: "var(--font-cinzel)", fontSize: 12, letterSpacing: "0.4em",
            color: "var(--accent1)", textTransform: "uppercase", marginBottom: 28,
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <span style={{ width: 32, height: 1, background: "var(--accent1)", flexShrink: 0 }} />
            Proficiency Levels
          </p>
          {SKILL_BARS.map((bar) => (
            <div key={bar.name} style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{bar.name}</span>
                <span style={{ fontFamily: "var(--font-cinzel)", fontSize: 11, color: "var(--muted)" }}>{bar.percentage}%</span>
              </div>
              <div style={{ height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                <div
                  className="skill-bar-fill"
                  data-pct={bar.percentage}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
