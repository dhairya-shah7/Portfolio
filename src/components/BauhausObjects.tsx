"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, Move } from "lucide-react";

/**
 * Draggable Bauhaus & Risograph Playground Objects for the Hero
 */
export function DraggableBauhausPlayground() {
  return (
    <div className="relative w-full h-[380px] sm:h-[440px] border-[2.5px] border-[var(--ink)] bg-white/75 overflow-hidden shadow-[8px_8px_0_var(--ink)]">
      {/* Subtle architectural crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(18,18,18,0.12) 1.2px, transparent 1.2px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 border-2 border-[var(--ink)] bg-[var(--c3)] px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--ink)]">
        <Move className="h-3 w-3" />
        Hold &amp; Move Me
      </div>

      {/* Object 1: Giant Split Bauhaus Circle */}
      <motion.div
        drag
        dragElastic={0.2}
        whileDrag={{ scale: 1.08, rotate: 12, cursor: "grabbing" }}
        whileHover={{ scale: 1.04, cursor: "grab" }}
        initial={{ x: 24, y: 58, rotate: -6 }}
        className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border-[3px] border-[var(--ink)] overflow-hidden shadow-[5px_5px_0_var(--ink)] select-none"
      >
        <div className="w-full h-1/2 bg-[var(--c1)]" />
        <div className="w-full h-1/2 bg-[var(--c3)] flex items-center justify-center font-mono text-xs font-bold text-[var(--ink)]">
          AI // ML
        </div>
      </motion.div>

      {/* Object 2: Cobalt Isometric Block */}
      <motion.div
        drag
        dragElastic={0.2}
        whileDrag={{ scale: 1.08, rotate: -10, cursor: "grabbing" }}
        whileHover={{ scale: 1.04, cursor: "grab" }}
        initial={{ x: 185, y: 42, rotate: 8 }}
        className="absolute w-32 h-32 border-[3px] border-[var(--ink)] bg-[var(--c2)] text-white p-3 flex flex-col justify-between shadow-[6px_6px_0_var(--ink)] select-none"
      >
        <div className="flex justify-between items-center font-mono text-[10px]">
          <span>FIG.02</span>
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--c3)] border border-[var(--ink)]" />
        </div>
        <div className="font-display text-2xl font-extrabold leading-none">
          APPS
          <br />
          + AI
        </div>
      </motion.div>

      {/* Object 3: Halftone Triangle Stamp */}
      <motion.div
        drag
        dragElastic={0.2}
        whileDrag={{ scale: 1.1, rotate: 18, cursor: "grabbing" }}
        whileHover={{ scale: 1.05, cursor: "grab" }}
        initial={{ x: 70, y: 215, rotate: -10 }}
        className="absolute select-none"
      >
        <svg width="128" height="114" viewBox="0 0 128 114" className="drop-shadow-[5px_5px_0_var(--ink)]">
          <polygon
            points="64,6 122,108 6,108"
            fill="var(--c4)"
            stroke="var(--ink)"
            strokeWidth="3.5"
          />
          <circle cx="64" cy="72" r="14" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      </motion.div>

      {/* Object 4: SIH Finalist Sticker */}
      <motion.div
        drag
        dragElastic={0.2}
        whileDrag={{ scale: 1.08, cursor: "grabbing" }}
        whileHover={{ scale: 1.04, cursor: "grab" }}
        initial={{ x: 210, y: 205, rotate: -4 }}
        className="absolute rounded-full border-[2.5px] border-[var(--ink)] bg-[var(--c3)] px-4 py-2 font-mono text-xs font-bold text-[var(--ink)] shadow-[4px_4px_0_var(--ink)] flex items-center gap-1.5 select-none"
      >
        <Sparkles className="h-3.5 w-3.5" />
        SIH &apos;25 FINALIST
      </motion.div>

      {/* Object 5: 100+ Users Pill */}
      <motion.div
        drag
        dragElastic={0.2}
        whileDrag={{ scale: 1.08, cursor: "grabbing" }}
        whileHover={{ scale: 1.04, cursor: "grab" }}
        initial={{ x: 185, y: 285, rotate: 5 }}
        className="absolute border-[2.5px] border-[var(--ink)] bg-white px-4 py-2 font-mono text-xs font-bold text-[var(--ink)] shadow-[4px_4px_0_var(--c1)] select-none"
      >
        100+ LIVE USERS @ MOODLE 2.0
      </motion.div>

      {/* Object 6: DS Monogram Seal */}
      <motion.div
        drag
        dragElastic={0.2}
        whileDrag={{ scale: 1.1, rotate: -15, cursor: "grabbing" }}
        whileHover={{ scale: 1.05, cursor: "grab" }}
        initial={{ x: 24, y: 318, rotate: 4 }}
        className="absolute border-[2.5px] border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] px-3.5 py-1.5 font-display text-sm font-extrabold tracking-widest shadow-[4px_4px_0_var(--c2)] select-none"
      >
        DS // NOTLARP.WORKS
      </motion.div>
    </div>
  );
}

/**
 * Scroll-driven Parallax Floating Geometric Objects in the background
 */
export function ScrollParallaxObjects() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const r1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const r2 = useTransform(scrollYProgress, [0, 1], [0, -140]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        style={{ y: y1, rotate: r1 }}
        className="absolute top-[18%] -right-12 w-36 h-36 rounded-full border-[3px] border-[var(--ink)]/20 bg-[var(--c3)]/25"
      />
      <motion.div
        style={{ y: y2, rotate: r2 }}
        className="absolute top-[58%] -left-10 w-28 h-28 border-[3px] border-[var(--ink)]/20 bg-[var(--c1)]/15"
      />
    </div>
  );
}

/**
 * Kinetic Marquee Ticker
 */
export function MarqueeStrip() {
  const items = [
    "AETHEL // SAVING SERVER ENERGY",
    "MOODLE 2.0 // 100+ STUDENTS",
    "REGIMENT // INSTANT CYBER GUARD",
    "VERDE // FASTER GREEN AI",
    "ECHOLOCATE // INDOOR NAVIGATION",
    "SHUNYA-X // ISRO SPACE WEATHER",
    "V.E.R.D.A.N.T. // GOOGLE & DEEPMIND",
  ];

  return (
    <div className="border-y-[2.5px] border-[var(--ink)] bg-[var(--c3)] py-2.5 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8 font-mono text-xs sm:text-sm font-bold tracking-wider text-[var(--ink)]">
        {[...items, ...items].map((label, idx) => (
          <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span>{label}</span>
            <span className="h-2.5 w-2.5 rotate-45 bg-[var(--c1)] border border-[var(--ink)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
