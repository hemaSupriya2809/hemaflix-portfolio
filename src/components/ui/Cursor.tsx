"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = 0, my = 0;
    let cx = 0, cy = 0;
    let rx = 0, ry = 0;
    let gx = 0, gy = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    document.addEventListener("mousemove", onMove, { passive: true });

    function loop() {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      gx += (mx - gx) * 0.07;
      gy += (my - gy) * 0.07;
      if (dotRef.current) {
        dotRef.current.style.left = cx + "px";
        dotRef.current.style.top = cy + "px";
      }
      if (ringRef.current) {
        ringRef.current.style.left = rx + "px";
        ringRef.current.style.top = ry + "px";
      }
      if (glowRef.current) {
        glowRef.current.style.left = gx + "px";
        glowRef.current.style.top = gy + "px";
      }
      raf = requestAnimationFrame(loop);
    }
    loop();

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
    </>
  );
}
