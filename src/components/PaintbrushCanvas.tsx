"use client";

import { useEffect, useRef, useState } from "react";

interface Splash {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  color: string;
  alpha: number;
  decay: number;
}

const VIBRANT_COLORS = [
  "#ff3b1d", // Vermilion
  "#1d4ed8", // Cobalt
  "#fde047", // Acid Yellow
  "#10b981", // Mint
  "#ff2e93", // Fluo Pink
  "#ff7b00", // Tangerine
  "#6366f1", // Indigo
];

export function PaintbrushCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false, down: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const splashes: Splash[] = [];
    let colorIdx = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawnSplash = (
      x: number,
      y: number,
      count: number,
      baseSize: number
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 2.2;
        const color =
          VIBRANT_COLORS[(colorIdx + Math.floor(Math.random() * 3)) % VIBRANT_COLORS.length];
        splashes.push({
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 16,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: baseSize * (0.35 + Math.random() * 0.4),
          maxRadius: baseSize * (1.1 + Math.random() * 1.4),
          color,
          alpha: 0.34,
          decay: 0.0045 + Math.random() * 0.004,
        });
      }
      colorIdx = (colorIdx + 1) % VIBRANT_COLORS.length;
      if (splashes.length > 220) {
        splashes.splice(0, splashes.length - 220);
      }
    };

    let lastMove = 0;
    const onPointerMove = (e: PointerEvent) => {
      setCursor((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        visible: e.pointerType !== "touch",
      }));
      const now = performance.now();
      if (now - lastMove > 28) {
        spawnSplash(e.clientX, e.clientY, 2, 24);
        lastMove = now;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      setCursor((prev) => ({ ...prev, down: true }));
      spawnSplash(e.clientX, e.clientY, 10, 44);
    };

    const onPointerUp = () => {
      setCursor((prev) => ({ ...prev, down: false }));
    };

    let lastScroll = 0;
    const onScroll = () => {
      const now = performance.now();
      if (now - lastScroll > 65) {
        const rx = Math.random() * window.innerWidth;
        const ry = Math.random() * window.innerHeight;
        spawnSplash(rx, ry, 3, 38);
        lastScroll = now;
      }
    };

    const onPointerLeave = () => {
      setCursor((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    const render = () => {
      animId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.97;
        s.vy *= 0.97;
        s.radius += (s.maxRadius - s.radius) * 0.08;
        s.alpha -= s.decay;

        if (s.alpha <= 0.005) {
          splashes.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      />

      {/* Paintbrush Custom Cursor (Desktop) */}
      {cursor.visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-[120] hidden md:block transition-transform duration-75"
          style={{
            transform: `translate3d(${cursor.x - 4}px, ${cursor.y - 28}px, 0) scale(${
              cursor.down ? 0.88 : 1
            }) rotate(${cursor.down ? -14 : 0}deg)`,
          }}
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            className="drop-shadow-[2px_3px_0_rgba(18,18,18,0.85)]"
          >
            {/* Brush Handle */}
            <path
              d="M29 3L16 16L20 20L33 7C34.2 5.8 34.2 4.2 33 3C31.8 1.8 30.2 1.8 29 3Z"
              fill="#fde047"
              stroke="#121212"
              strokeWidth="2.2"
            />
            {/* Metal Ferrule */}
            <path
              d="M16 16L13 19L17 23L20 20L16 16Z"
              fill="#ffffff"
              stroke="#121212"
              strokeWidth="2.2"
            />
            {/* Paint Bristles Tip */}
            <path
              d="M13 19C9.5 20.5 7 24 6 29C11 28 15 26 17 23L13 19Z"
              fill="#ff3b1d"
              stroke="#121212"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </>
  );
}
