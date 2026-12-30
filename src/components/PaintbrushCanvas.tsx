"use client";

import { useEffect, useRef, useState } from "react";
import { Eraser } from "lucide-react";

const BRUSH_COLORS = [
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
  const [cursor, setCursor] = useState({
    x: -100,
    y: -100,
    visible: false,
    down: false,
    color: BRUSH_COLORS[0],
  });
  const [hasDrawn, setHasDrawn] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let colorIdx = 0;
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Preserve existing drawing on resize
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

    const drawSegment = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      color: string,
      width: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input")) return;

      isDrawing = true;
      lastX = e.clientX;
      lastY = e.clientY;
      colorIdx = (colorIdx + 1) % BRUSH_COLORS.length;
      const nextColor = BRUSH_COLORS[colorIdx];

      setCursor((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        down: true,
        color: nextColor,
      }));
      setHasDrawn(true);

      // Paint a dab on click/tap
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = nextColor;
      ctx.beginPath();
      ctx.arc(e.clientX, e.clientY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const onPointerMove = (e: PointerEvent) => {
      const color = BRUSH_COLORS[colorIdx];
      setCursor((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        visible: e.pointerType !== "touch",
      }));

      if (lastX === 0 && lastY === 0) {
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }

      if (isDrawing) {
        // Bold persistent brush stroke when holding/dragging
        drawSegment(lastX, lastY, e.clientX, e.clientY, color, 18, 0.85);
      } else {
        // Light watercolor ribbon on hover
        drawSegment(lastX, lastY, e.clientX, e.clientY, color, 8, 0.22);
        setHasDrawn(true);
      }

      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      isDrawing = false;
      setCursor((prev) => ({ ...prev, down: false }));
    };

    const onPointerLeave = () => {
      isDrawing = false;
      lastX = 0;
      lastY = 0;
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

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    setHasDrawn(false);
  };

  return (
    <>
      {/* z-0 sits directly ON TOP of .bg-riso-paper background, BEHIND z-10 content */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />

      {hasDrawn && (
        <button
          onClick={clearCanvas}
          className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-1.5 border-2 border-[var(--ink)] bg-white px-3 py-1.5 font-mono text-xs font-bold shadow-[3px_3px_0_var(--ink)] hover:bg-[var(--c3)] transition cursor-pointer"
          aria-label="Clear canvas paint"
        >
          <Eraser className="h-3.5 w-3.5" />
          Clear Paint
        </button>
      )}

      {/* Paintbrush Custom Cursor (Desktop) */}
      {cursor.visible && (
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
