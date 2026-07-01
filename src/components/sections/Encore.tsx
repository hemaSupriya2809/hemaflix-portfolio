"use client";

import { useEffect, useRef } from "react";
import { ACHIEVEMENTS } from "@/lib/data";

export default function Encore() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let fired = false;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !fired) {
            fired = true;
            const burst = () => {
              const colors = ["#FF4F87", "#00D9FF", "#F5C65B", "#ffffff", "#a01050"];
              for (let i = 0; i < 22; i++) {
                const p = document.createElement("div");
                p.className = "confetti-piece";
                const sz = Math.random() * 9 + 4;
                p.style.cssText = `
                  left:${Math.random() * 100}%;top:-10px;
                  width:${sz}px;height:${sz}px;
                  background:${colors[i % 5]};
                  animation-duration:${Math.random() * 2.2 + 2}s;
                  animation-delay:${Math.random() * 0.8}s;
                  border-radius:${Math.random() > 0.5 ? "50%" : "2px"};
                `;
                document.body.appendChild(p);
                setTimeout(() => p.remove(), 4500);
              }
            };
            burst();
            setTimeout(burst, 1100);
            setTimeout(burst, 2200);
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="encore"
      aria-label="Encore — Achievements and Certificates"
      style={{
        padding: "110px clamp(20px,5vw,80px)",
        position: "relative",
        overflow: "hidden",
        background: `
          radial-gradient(ellipse 60% 50% at 50% 0%,rgba(245,198,91,.07) 0%,transparent 60%),
          var(--bg)
        `,
      }}
    >
      <div style={{ maxWidth: 1220, margin: "0 auto 56px" }}>
        <p className="reveal" style={{ fontFamily: "var(--font-cinzel)", fontSize: 11, letterSpacing: "0.5em", color: "var(--accent1)", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ display: "block", width: 32, height: 1, background: "var(--accent1)", flexShrink: 0 }} />
          🏆 Encore
        </p>
        <h2 className="reveal rd1" style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(30px,5.5vw,60px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "0.03em", marginBottom: 18 }}>
          Standing<br />Ovation
        </h2>
        <div className="reveal rd1" style={{ width: 80, height: 2, background: "linear-gradient(to right,var(--accent1),var(--accent2),transparent)" }} />
      </div>

      <div style={{ maxWidth: 1220, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(275px,1fr))", gap: 22 }}>
        {ACHIEVEMENTS.map((item, idx) => (
          <div
            key={item.title}
            className={`trophy-card reveal${idx > 0 ? ` rd${Math.min(idx % 5, 5)}` : ""}`}
            tabIndex={0}
          >
            <div style={{ fontSize: 34, marginBottom: 10 }}>{item.icon}</div>
            <p style={{ fontSize: "9.5px", letterSpacing: "0.3em", color: "var(--highlight)", textTransform: "uppercase", marginBottom: 7 }}>{item.category}</p>
            <h3 style={{ fontFamily: "var(--font-cinzel)", fontSize: 15, fontWeight: 600, color: "var(--text)", marginBottom: 7, lineHeight: 1.4 }}>{item.title}</h3>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.65 }}>{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
