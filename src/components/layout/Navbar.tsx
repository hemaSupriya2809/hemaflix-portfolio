"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      navRef.current?.classList.toggle("scrolled", window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Active link highlighting
    const links = document.querySelectorAll<HTMLAnchorElement>(".nav-link-item");
    const sections = document.querySelectorAll("section[id]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            links.forEach((a) =>
              a.classList.toggle(
                "nav-active",
                a.getAttribute("href") === "#" + e.target.id
              )
            );
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((s) => obs.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    document.body.style.overflow = "";
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? "hidden" : "";
  };

  return (
    <>
      <nav ref={navRef} className="nav-bar" role="navigation" aria-label="Theatre navigation">
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 68,
          }}
        >
          <a
            href="#lobby"
            className="nav-brand-glow"
            aria-label="Home"
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: 17,
              letterSpacing: "0.2em",
              color: "var(--highlight)",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
            onClick={(e) => { e.preventDefault(); handleNavClick("#lobby"); }}
          >
            ✦ &nbsp;HST
          </a>

          {/* Desktop links */}
          <ul
            role="list"
            style={{ display: "flex", gap: "clamp(10px,1.8vw,26px)", listStyle: "none", alignItems: "center" }}
            className="desktop-nav"
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link-item"
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "10.5px",
                    letterSpacing: "0.18em",
                    color: "var(--muted)",
                    textDecoration: "none",
                    textTransform: "uppercase",
                    transition: "color 0.3s",
                    padding: "4px 2px",
                    position: "relative",
                  }}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                >
                  <span style={{ fontSize: 13, marginRight: 3 }}>{item.emoji}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <button
            className={`nav-ham${menuOpen ? " open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={toggleMenu}
            style={{
              display: "none",
              flexDirection: "column",
              gap: 5,
              background: "transparent",
              border: "none",
              padding: 8,
              cursor: "none",
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-label="Mobile navigation"
          style={{
            position: "fixed",
            inset: 0,
            top: 68,
            background: "rgba(8,9,13,0.97)",
            backdropFilter: "blur(20px)",
            zIndex: 499,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
          }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: 19,
                letterSpacing: "0.22em",
                color: "var(--text)",
                textDecoration: "none",
                textTransform: "uppercase",
              }}
              onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
            >
              {item.emoji} &nbsp;{item.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .desktop-nav { display: none !important; }
          .nav-ham { display: flex !important; }
        }
        .nav-link-item::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0; right: 0;
          height: 1px;
          background: var(--accent1);
          transform: scaleX(0);
          transition: transform 0.3s;
          transform-origin: left;
        }
        .nav-link-item:hover { color: var(--text) !important; }
        .nav-link-item:hover::after { transform: scaleX(1); }
        .nav-link-item.nav-active { color: var(--highlight) !important; }
        .nav-link-item.nav-active::after { transform: scaleX(1); background: var(--highlight) !important; }
        .nav-ham span {
          display: block; width: 22px; height: 2px;
          background: var(--text); transition: all 0.3s; border-radius: 1px;
        }
        .nav-ham.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .nav-ham.open span:nth-child(2) { opacity: 0; }
        .nav-ham.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
      `}</style>
    </>
  );
}
