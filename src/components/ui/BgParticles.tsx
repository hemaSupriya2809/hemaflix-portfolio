"use client";

import { useEffect, useRef } from "react";

export default function BgParticles() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const wrap = ref.current;
    const colors = [
      "rgba(255,79,135,",
      "rgba(0,217,255,",
      "rgba(245,198,91,",
    ];
    for (let i = 0; i < 32; i++) {
      const p = document.createElement("div");
      const sz = Math.random() * 3 + 1;
      const c = colors[i % 3];
      p.style.cssText = `
        position:absolute;border-radius:50%;
        width:${sz}px;height:${sz}px;
        left:${Math.random() * 100}%;
        background:${c}0.55);
        --op:${Math.random() * 0.5 + 0.2};
        --dx:${(Math.random() - 0.5) * 60}px;
        animation:bgFloat ${Math.random() * 20 + 14}s linear infinite;
        animation-delay:${Math.random() * -24}s;
        opacity:0;
      `;
      wrap.appendChild(p);
    }
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    />
  );
}
