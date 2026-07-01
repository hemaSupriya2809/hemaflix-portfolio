"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// Client-only components
const Cursor        = dynamic(() => import("@/components/ui/Cursor"),        { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/ui/ScrollProgress"), { ssr: false });
const BackToTop     = dynamic(() => import("@/components/ui/BackToTop"),     { ssr: false });
const BgParticles   = dynamic(() => import("@/components/ui/BgParticles"),   { ssr: false });
const IntroScene    = dynamic(() => import("@/components/sections/IntroScene"), { ssr: false });

import Navbar    from "@/components/layout/Navbar";
import Lobby     from "@/components/sections/Lobby";
import MainStage from "@/components/sections/MainStage";
import ActOne    from "@/components/sections/ActOne";
import ActTwo    from "@/components/sections/ActTwo";
import Encore    from "@/components/sections/Encore";
import Playbill  from "@/components/sections/Playbill";
import Backstage from "@/components/sections/Backstage";
import Footer    from "@/components/sections/Footer";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLenis }        from "@/hooks/useLenis";

const GlowDivider = () => <div className="section-glow-divider" aria-hidden="true" />;

function MainApp() {
  useScrollReveal();
  useLenis();

  // Stage lights follow mouse
  useEffect(() => {
    const lights = document.querySelectorAll<HTMLElement>(".stage-light");
    const onMove = (e: MouseEvent) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 10;
      lights.forEach((l, i) => {
        l.style.transform = `rotate(${dx * (i % 2 === 0 ? 1 : -1)}deg)`;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Global overlays */}
      <Cursor />
      <ScrollProgress />
      <BackToTop />
      <BgParticles />

      {/* Main portfolio */}
      <div id="main-content" aria-label="Hema Supriya T — Portfolio">
        <Navbar />
        <main>
          <Lobby />
          <GlowDivider />
          <MainStage />
          <GlowDivider />
          <ActOne />
          <GlowDivider />
          <ActTwo />
          <GlowDivider />
          <Encore />
          <GlowDivider />
          <Playbill />
          <GlowDivider />
          <Backstage />
        </main>
        <Footer />
      </div>

      <style>{`
        .skip-link {
          position: fixed; top: -100%; left: 50%; transform: translateX(-50%);
          background: var(--accent1); color: #fff; padding: 10px 20px;
          border-radius: 4px; z-index: 10000; text-decoration: none; font-weight: 600;
          transition: top .2s; font-size: 14px;
        }
        .skip-link:focus { top: 10px; }
        @keyframes bgFloat {
          0%   { transform: translateY(105vh) translateX(0); opacity: 0; }
          5%   { opacity: var(--op, 0.6); }
          90%  { opacity: calc(var(--op, 0.6) * 0.5); }
          100% { transform: translateY(-5vh) translateX(var(--dx)); opacity: 0; }
        }
      `}</style>
    </>
  );
}

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      {!introComplete && (
        <IntroScene onComplete={() => setIntroComplete(true)} />
      )}
      {introComplete && <MainApp />}
    </>
  );
}
