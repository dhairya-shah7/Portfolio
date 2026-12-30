"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { STORY_CHAPTERS, type StoryChapter } from "@/data/portfolio";

function MorphingFloatingObjects({
  shape,
  scrollYProgress,
}: {
  shape: StoryChapter["shape"];
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const floatY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const gentleSpin = useTransform(scrollYProgress, [0, 1], [-12, 24]);

  return (
    <motion.div
      style={{ y: floatY }}
      className="relative w-full h-[380px] sm:h-[430px] lg:h-[460px] flex items-center justify-center select-none pointer-events-none scale-[0.92] sm:scale-105 lg:scale-115 origin-center"
    >
      <AnimatePresence mode="wait">
        {shape === "thermal" && (
          <motion.div
            key="thermal"
            initial={{ opacity: 0, scale: 0.72, rotate: -25 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.72, rotate: 25 }}
            transition={{ type: "spring", stiffness: 210, damping: 20 }}
            className="relative flex items-center justify-center"
          >
            {/* Outer Bauhaus Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-56 h-56 rounded-full border-[4px] border-[var(--ink)] bg-[var(--c1)] flex items-center justify-center shadow-[8px_8px_0_var(--ink)]"
            >
              <div className="w-36 h-36 rounded-full border-[4px] border-[var(--ink)] bg-[var(--c3)] flex items-center justify-center">
                <div className="w-16 h-16 border-[4px] border-[var(--ink)] bg-white rotate-45 flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-[var(--c1)] border-2 border-[var(--ink)]" />
                </div>
              </div>
            </motion.div>

            {/* Orbiting Satellite Pill */}
            <motion.div
              style={{ rotate: gentleSpin }}
              className="absolute -top-4 -right-6 border-[2.5px] border-[var(--ink)] bg-white px-3 py-1 font-mono text-xs font-bold shadow-[4px_4px_0_var(--ink)]"
            >
              61.4°C · -24% CO₂
            </motion.div>
            <div className="absolute -bottom-3 -left-4 border-[2.5px] border-[var(--ink)] bg-[var(--c3)] px-3 py-1 font-mono text-xs font-bold shadow-[4px_4px_0_var(--ink)]">
              AETHEL // 184W
            </div>
          </motion.div>
        )}

        {shape === "campus" && (
          <motion.div
            key="campus"
            initial={{ opacity: 0, scale: 0.72, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.72, y: -24 }}
            transition={{ type: "spring", stiffness: 210, damping: 20 }}
            className="relative flex flex-col items-center gap-3"
          >
            {/* Floating Interlocking Bauhaus Blocks (No Outer Box) */}
            <div className="flex items-end gap-3">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-28 border-[3.5px] border-[var(--ink)] bg-[var(--c2)] text-white flex items-center justify-center font-display text-2xl font-extrabold shadow-[6px_6px_0_var(--ink)]"
              >
                01
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
                className="w-24 h-36 border-[3.5px] border-[var(--ink)] bg-[var(--c3)] text-[var(--ink)] flex items-center justify-center font-mono text-2xl font-extrabold tracking-tight shadow-[6px_6px_0_var(--ink)]"
              >
                LMS
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-24 rounded-full border-[3.5px] border-[var(--ink)] bg-[var(--c4)] text-[var(--ink)] flex items-center justify-center font-mono text-xs font-extrabold shadow-[5px_5px_0_var(--ink)]"
              >
                100+
              </motion.div>
            </div>
            <div className="border-[2.5px] border-[var(--ink)] bg-white px-4 py-1.5 font-mono text-xs font-bold shadow-[4px_4px_0_var(--c2)]">
              MOODLE 2.0 // GLS UNIVERSITY
            </div>
          </motion.div>
        )}

        {shape === "radar" && (
          <motion.div
            key="radar"
            initial={{ opacity: 0, scale: 0.72, rotate: 20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.72, rotate: -20 }}
            transition={{ type: "spring", stiffness: 210, damping: 20 }}
            className="relative flex items-center justify-center"
          >
            {/* Floating Concentric Target Rings */}
            <motion.div
              animate={{ scale: [1, 1.07, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="w-56 h-56 rounded-full border-[4px] border-[var(--ink)] bg-[var(--c3)] flex items-center justify-center shadow-[8px_8px_0_var(--ink)]"
            >
              <div className="w-36 h-36 rounded-full border-[4px] border-[var(--ink)] bg-white flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="w-16 h-16 rounded-full border-[4px] border-[var(--ink)] bg-[var(--c1)] flex items-center justify-center"
                >
                  <div className="w-4 h-4 rounded-full bg-[var(--ink)]" />
                </motion.div>
              </div>
            </motion.div>

            <div className="absolute -top-3 -left-4 border-[2.5px] border-[var(--ink)] bg-[var(--c1)] text-white px-3 py-1 font-mono text-xs font-bold shadow-[4px_4px_0_var(--ink)]">
              INSTANT ALERTS
            </div>
            <div className="absolute -bottom-3 -right-4 border-[2.5px] border-[var(--ink)] bg-white px-3 py-1 font-mono text-xs font-bold shadow-[4px_4px_0_var(--ink)]">
              REGIMENT // AI GUARD
            </div>
          </motion.div>
        )}

        {shape === "waveform" && (
          <motion.div
            key="waveform"
            initial={{ opacity: 0, scale: 0.72, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.72, y: -20 }}
            transition={{ type: "spring", stiffness: 210, damping: 20 }}
            className="relative flex flex-col items-center gap-4"
          >
            {/* Floating Soundwave Pillars */}
            <div className="flex items-end gap-2.5 h-44">
              {[
                { h: 55, c: "var(--c1)" },
                { h: 110, c: "var(--c3)" },
                { h: 80, c: "var(--c2)" },
                { h: 145, c: "var(--c4)" },
                { h: 95, c: "var(--c1)" },
                { h: 130, c: "var(--c3)" },
                { h: 65, c: "var(--c2)" },
              ].map((bar, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [bar.h, Math.max(40, (bar.h + 45) % 160), bar.h] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.12 }}
                  style={{ backgroundColor: bar.c }}
                  className="w-7 border-[3px] border-[var(--ink)] shadow-[4px_4px_0_var(--ink)]"
                />
              ))}
            </div>
            <div className="border-[2.5px] border-[var(--ink)] bg-white px-4 py-1.5 font-mono text-xs font-bold shadow-[4px_4px_0_var(--c1)]">
              VYRA AI · CARDS OCEAN · 40% B2B
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ChapterBeat({
  chapter,
  onActivate,
}: {
  chapter: StoryChapter;
  onActivate: (idx: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onActivate(STORY_CHAPTERS.findIndex((c) => c.id === chapter.id));
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [chapter.id, onActivate]);

  return (
    <div
      ref={ref}
      id={chapter.id}
      className="bauhaus-card p-6 sm:p-8 min-h-[380px] flex flex-col justify-between"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="border-2 border-[var(--ink)] bg-[var(--c3)] px-2.5 py-0.5 font-mono text-xs font-bold">
            CHAPTER {chapter.index}
          </span>
          <span className="font-mono text-[11px] font-bold text-[var(--c2)]">
            {chapter.kicker}
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
          {chapter.title}
        </h3>
        <p className="mt-1.5 font-mono text-xs font-bold text-[var(--c1)]">
          {chapter.tagline}
        </p>

        <p className="mt-4 text-sm sm:text-base leading-relaxed opacity-90">
          {chapter.story}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t-2 border-[var(--ink)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {chapter.impact.map((imp) => (
            <span
              key={imp}
              className="border border-[var(--ink)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[11px] font-bold"
            >
              {imp}
            </span>
          ))}
        </div>

        {chapter.liveUrl && (
          <a
            href={chapter.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] px-3.5 py-1.5 font-mono text-xs font-bold hover:bg-[var(--c1)] hover:text-white transition"
          >
            {chapter.liveLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

export function ScrollytellingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={sectionRef}
      id="story"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block border-2 border-[var(--ink)] bg-[var(--c2)] text-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest shadow-[3px_3px_0_var(--ink)]">
            01 // Featured Projects
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
            Featured Work
          </h2>
        </div>
        <p className="font-mono text-xs max-w-xs opacity-80">
          Watch the shapes on the left transform as you scroll through each
          project.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[240px_1fr] md:grid-cols-[280px_1fr] lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Sticky Open-Canvas Morphing Objects BESIDE cards */}
        <div className="hidden sm:block lg:col-span-5 sticky top-20">
          <MorphingFloatingObjects
            shape={current.shape}
            scrollYProgress={scrollYProgress}
          />

          <div className="mt-4 flex items-center justify-center gap-2 max-w-[240px] mx-auto">
            {STORY_CHAPTERS.map((chap, idx) => (
              <a
                key={chap.id}
                href={`#${chap.id}`}
                className={`flex-1 h-2.5 border-2 border-[var(--ink)] transition-colors ${
                  idx === activeIndex ? "bg-[var(--c1)]" : "bg-white"
                }`}
                aria-label={`Jump to ${chap.title}`}
              />
            ))}
          </div>
        </div>

        {/* Scrolling Right Narrative Chapters */}
        <div className="lg:col-span-7 space-y-14 pb-8">
          {STORY_CHAPTERS.map((chapter) => (
            <ChapterBeat
              key={chapter.id}
              chapter={chapter}
              onActivate={setActiveIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
