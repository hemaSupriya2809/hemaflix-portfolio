"use client";

import { useEffect } from "react";
import { PROJECTS } from "@/lib/data";
import { getProjectIllustration } from "./ProjectIllustrations";

export default function ActTwo() {
  useEffect(() => {
    // 3D tilt on project cards
    const cards = document.querySelectorAll<HTMLElement>(".project-card");
    const handlers: Array<{ el: HTMLElement; move: (e: MouseEvent) => void; leave: () => void }> = [];

    cards.forEach((card) => {
      const move = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-10px) scale(1.012) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
        const illo = card.querySelector<HTMLElement>(".poster-illo");
        const num = card.querySelector<HTMLElement>(".poster-num");
        if (illo) illo.style.transform = `scale(1.08)`;
        if (num) num.style.transform = `translateY(-4px)`;
      };
      const leave = () => {
        card.style.transform = "";
        const illo = card.querySelector<HTMLElement>(".poster-illo");
        const num = card.querySelector<HTMLElement>(".poster-num");
        if (illo) illo.style.transform = "";
        if (num) num.style.transform = "";
      };
      card.addEventListener("mousemove", move, { passive: true });
      card.addEventListener("mouseleave", leave);
      handlers.push({ el: card, move, leave });
    });

    return () => {
      handlers.forEach(({ el, move, leave }) => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <section
      id="act2"
      aria-label="Act II — Projects"
      style={{
        padding: "110px clamp(20px,5vw,80px)",
        position: "relative",
        overflow: "hidden",
        background: `
          radial-gradient(ellipse 50% 50% at 50% 100%,rgba(106,16,52,.28) 0%,transparent 60%),
          var(--bg)
        `,
      }}
    >
      <div style={{ maxWidth: 1220, margin: "0 auto 56px" }}>
        <p className="reveal" style={{ fontFamily: "var(--font-cinzel)", fontSize: 11, letterSpacing: "0.5em", color: "var(--accent1)", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ display: "block", width: 32, height: 1, background: "var(--accent1)", flexShrink: 0 }} />
          🎬 Act II
        </p>
        <h2 className="reveal rd1" style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(30px,5.5vw,60px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "0.03em", marginBottom: 18 }}>
          Feature<br />Presentations
        </h2>
        <div className="reveal rd1" style={{ width: 80, height: 2, marginBottom: 0, background: "linear-gradient(to right,var(--accent1),var(--accent2),transparent)" }} />
      </div>

      <div style={{ maxWidth: 1220, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(310px,1fr))", gap: 26 }}>
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className={`project-card reveal${idx > 0 ? ` rd${Math.min(idx, 5)}` : ""}`}
            tabIndex={0}
            aria-label={`Project: ${project.title}`}
            style={{ opacity: project.isComingSoon ? 0.65 : 1 }}
          >
            {/* Poster */}
            <div style={{ height: 175, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ position: "absolute", inset: 0, background: project.posterGradient }} />
              <div className="poster-illo" style={{ position: "absolute", inset: 0, transition: "transform 0.4s" }}>
                {getProjectIllustration(project.id)}
              </div>
              <div
                className="poster-glow"
                style={{
                  position: "absolute", inset: 0, opacity: 0, transition: "opacity 0.4s",
                  background: `radial-gradient(ellipse 80% 80% at 50% 50%,${project.glowColor},transparent)`,
                }}
              />
              <div
                className="poster-num"
                aria-hidden="true"
                style={{
                  fontFamily: "var(--font-cinzel)", fontSize: 68, fontWeight: 900,
                  color: "rgba(255,255,255,0.06)", position: "absolute",
                  right: 14, bottom: -12, lineHeight: 1, letterSpacing: "-0.04em",
                  transition: "transform 0.4s", zIndex: 2,
                }}
              >
                {String(project.id).padStart(2, "0")}
              </div>
            </div>

            {/* Shimmer overlay */}
            <div className="card-shimmer" />

            {/* Body */}
            <div style={{ padding: 22, position: "relative", zIndex: 2 }}>
              <p style={{ fontSize: "9.5px", letterSpacing: "0.3em", color: project.id === 4 ? "var(--highlight)" : "var(--accent1)", textTransform: "uppercase", marginBottom: 7 }}>
                {project.category}
              </p>
              <h3 style={{ fontFamily: "var(--font-cinzel)", fontSize: 17, fontWeight: 700, color: project.isComingSoon ? "var(--muted)" : "var(--text)", marginBottom: 9, lineHeight: 1.3 }}>
                {project.title}
              </h3>
              <p style={{ fontSize: 13, lineHeight: 1.68, color: "var(--muted)", marginBottom: 14, fontStyle: project.isComingSoon ? "italic" : "normal" }}>
                {project.description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                {project.tags.map((tag) => (
                  <span key={tag} style={{ fontSize: "9.5px", letterSpacing: "0.1em", color: "var(--accent2)", border: "1px solid rgba(0,217,255,0.22)", borderRadius: 2, padding: "3px 8px", background: "rgba(0,217,255,0.04)", opacity: project.isComingSoon ? 0.4 : 1 }}>
                    {tag}
                  </span>
                ))}
              </div>
              {!project.isComingSoon && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 7,
                      fontFamily: "var(--font-cinzel)", fontSize: 10.5, letterSpacing: "0.14em",
                      padding: "9px 16px", borderRadius: 2, border: "1px solid var(--accent1)",
                      background: "rgba(255,79,135,0.12)", color: "var(--accent1)",
                      textDecoration: "none", cursor: "none", textTransform: "uppercase",
                      transition: "all 0.3s", width: "100%", justifyContent: "center",
                    }}
                    aria-label={`View ${project.title} on GitHub`}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(255,79,135,0.26)";
                      e.currentTarget.style.boxShadow = "0 0 22px var(--glow1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(255,79,135,0.12)";
                      e.currentTarget.style.boxShadow = "";
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    View on GitHub
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      <style>{`
        .project-card:hover .poster-glow { opacity: 1 !important; }
        .project-card::before {
          content: ''; position: absolute; inset: 0; opacity: 0;
          background: linear-gradient(135deg, rgba(255,79,135,.07), rgba(0,217,255,.05));
          transition: opacity 0.4s; z-index: 0;
        }
        .project-card:hover::before { opacity: 1; }
      `}</style>
    </section>
  );
}
