"use client";

import { useEffect, useRef, useState } from "react";
import { Eraser, Ban, Paintbrush } from "lucide-react";

const PAINT_COLORS = [
  "#e63946", // Cadmium Red
  "#1d4ed8", // Ultramarine Blue
  "#f59e0b", // Cadmium Yellow
  "#059669", // Viridian Green
  "#db2777", // Rose Gouache
  "#ea580c", // Tangerine Paint
  "#7c3aed", // Cobalt Violet
];

export function PaintbrushCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paintEnabledRef = useRef(true);

  const [paintEnabled, setPaintEnabled] = useState(true);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [cursor, setCursor] = useState({
    x: -100,
    y: -100,
    visible: false,
    down: false,
    color: PAINT_COLORS[0],
  });

  useEffect(() => {
    paintEnabledRef.current = paintEnabled;
    if (!paintEnabled) {
      setCursor((prev) => ({ ...prev, visible: false, down: false }));
      document.body.style.cursor = "";
    } else if (window.matchMedia("(min-width: 768px)").matches) {
      document.body.style.cursor = "none";
    }
    return () => {
      document.body.style.cursor = "";
    };
  }, [paintEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let colorIdx = 0;
    let isHolding = false;
    let hasPrev = false;
    let prevX = 0;
    let prevY = 0;
    let midX = 0;
    let midY = 0;
    let currentWidth = 14;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const snapshot = document.createElement("canvas");
      snapshot.width = canvas.width;
      snapshot.height = canvas.height;
      const sCtx = snapshot.getContext("2d");
      if (sCtx && canvas.width > 0 && canvas.height > 0) {
        sCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (sCtx && snapshot.width > 0 && snapshot.height > 0) {
        ctx.drawImage(snapshot, 0, 0, window.innerWidth, window.innerHeight);
      }
    };
    resize();

    const onPointerDown = (e: PointerEvent) => {
      if (!paintEnabledRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input")) return;

      isHolding = true;
      colorIdx = (colorIdx + 1) % PAINT_COLORS.length;
      const nextColor = PAINT_COLORS[colorIdx];

      prevX = e.clientX;
      prevY = e.clientY;
      midX = e.clientX;
      midY = e.clientY;
      hasPrev = true;
      currentWidth = 20;

      setCursor((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        down: true,
        color: nextColor,
      }));
      setHasDrawn(true);

      // Solid opaque paint dab
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.fillStyle = nextColor;
      ctx.beginPath();
      ctx.arc(e.clientX, e.clientY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!paintEnabledRef.current) return;
      const target = e.target as HTMLElement | null;

      setCursor((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        visible: e.pointerType !== "touch",
      }));

      // Don't paint over interactive controls
      if (!isHolding && target?.closest("a, button, input")) {
        hasPrev = false;
        return;
      }

      if (!hasPrev) {
        prevX = e.clientX;
        prevY = e.clientY;
        midX = e.clientX;
        midY = e.clientY;
        hasPrev = true;
        return;
      }

      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      const dist = Math.hypot(dx, dy);
      if (dist < 1.5) return;

      // Smooth flowy width based on speed + whether holding
      const targetWidth = isHolding
        ? Math.max(12, Math.min(26, 26 - dist * 0.25))
        : Math.max(7, Math.min(14, 14 - dist * 0.15));
      currentWidth += (targetWidth - currentWidth) * 0.35;

      const newMidX = (prevX + e.clientX) / 2;
      const newMidY = (prevY + e.clientY) / 2;

      ctx.save();
      ctx.globalAlpha = 1; // Proper opaque paint
      ctx.strokeStyle = PAINT_COLORS[colorIdx];
      ctx.lineWidth = currentWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.quadraticCurveTo(prevX, prevY, newMidX, newMidY);
      ctx.stroke();
      ctx.restore();

      prevX = e.clientX;
      prevY = e.clientY;
      midX = newMidX;
      midY = newMidY;
      setHasDrawn(true);
    };

    const onPointerUp = () => {
      isHolding = false;
      setCursor((prev) => ({ ...prev, down: false }));
    };

    const onPointerLeave = () => {
      isHolding = false;
      hasPrev = false;
      setCursor((prev) => ({ ...prev, visible: false, down: false }));
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    setHasDrawn(false);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />

      {/* Bottom-Right Toggle: No Paint -> (draws) -> Clear Paint -> No Paint */}
      <div className="fixed bottom-4 right-4 z-50">
        {!paintEnabled ? (
          <button
            onClick={() => setPaintEnabled(true)}
            className="inline-flex items-center gap-1.5 border-2 border-[var(--ink)] bg-[var(--c3)] px-3.5 py-2 font-mono text-xs font-bold shadow-[4px_4px_0_var(--ink)] hover:bg-[var(--c4)] transition cursor-pointer"
          >
            <Paintbrush className="h-3.5 w-3.5" />
            Enable Paint
          </button>
        ) : hasDrawn ? (
          <button
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 border-2 border-[var(--ink)] bg-white px-3.5 py-2 font-mono text-xs font-bold shadow-[4px_4px_0_var(--ink)] hover:bg-[var(--c3)] transition cursor-pointer"
          >
            <Eraser className="h-3.5 w-3.5" />
            Clear Paint
          </button>
        ) : (
          <button
            onClick={() => setPaintEnabled(false)}
            className="inline-flex items-center gap-1.5 border-2 border-[var(--ink)] bg-white px-3.5 py-2 font-mono text-xs font-bold shadow-[4px_4px_0_var(--ink)] hover:bg-[var(--c1)] hover:text-white transition cursor-pointer"
          >
            <Ban className="h-3.5 w-3.5" />
            No Paint
          </button>
        )}
      </div>

      {/* Paintbrush Custom Cursor (Desktop, only when painting enabled) */}
      {paintEnabled && cursor.visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-[120] hidden md:block"
          style={{
            transform: `translate3d(${cursor.x - 5}px, ${cursor.y - 29}px, 0) scale(${
              cursor.down ? 0.9 : 1
            }) rotate(${cursor.down ? -16 : 0}deg)`,
          }}
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            className="drop-shadow-[2px_3px_0_rgba(18,18,18,0.85)]"
          >
            <path
              d="M29 3L16 16L20 20L33 7C34.2 5.8 34.2 4.2 33 3C31.8 1.8 30.2 1.8 29 3Z"
              fill="#fde047"
              stroke="#121212"
              strokeWidth="2.2"
            />
            <path
              d="M16 16L13 19L17 23L20 20L16 16Z"
              fill="#ffffff"
              stroke="#121212"
              strokeWidth="2.2"
            />
            <path
              d="M13 19C9.5 20.5 7 24 6 29C11 28 15 26 17 23L13 19Z"
              fill={cursor.color}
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
