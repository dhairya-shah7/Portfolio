"use client";

import { ArrowUpRight, Mail, Phone, Code2, Globe } from "lucide-react";
import {
  ARCHIVE_BUILDS,
  EXPERIENCES,
  PROFILE,
} from "@/data/portfolio";
import {
  DraggableBauhausPlayground,
  MarqueeStrip,
  ScrollParallaxObjects,
} from "@/components/BauhausObjects";
import { PaintbrushCanvas } from "@/components/PaintbrushCanvas";
import { ScrollytellingSection } from "@/components/ScrollytellingSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-riso-paper md:cursor-none">
      <PaintbrushCanvas />
      <ScrollParallaxObjects />

      {/* Sticky Bauhaus Top Bar */}
      <header className="sticky top-0 z-40 border-b-[2.5px] border-[var(--ink)] bg-[var(--paper)]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 font-display font-extrabold text-base tracking-tight"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center border-2 border-[var(--ink)] bg-[var(--c1)] text-white text-xs font-mono shadow-[2px_2px_0_var(--ink)]">
              DS
            </span>
            <span className="hidden sm:inline">DHAIRYA.SHAH</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 font-mono text-xs font-bold uppercase">
            <a href="#story" className="hover:text-[var(--c1)] transition">
              01. Projects
            </a>
            <a href="#archive" className="hover:text-[var(--c2)] transition">
              02. Archive
            </a>
            <a href="#experience" className="hover:text-[var(--c1)] transition">
              03. Experience
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1 border-2 border-[var(--ink)] bg-[var(--c3)] px-3.5 py-1.5 font-mono text-xs font-bold shadow-[3px_3px_0_var(--ink)] hover:bg-[var(--c1)] hover:text-white transition"
            >
              Hire
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Split Bauhaus + Draggable Objects Hero */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-block border-2 border-[var(--ink)] bg-white px-3 py-1 font-mono text-xs font-bold uppercase shadow-[4px_4px_0_var(--c1)] mb-6">
                {PROFILE.role} · {PROFILE.location}
              </div>

              <h1 className="font-display text-5xl sm:text-7xl font-extrabold tracking-tight leading-[0.94]">
                TECH THAT{" "}
                <span className="inline-block bg-[var(--c1)] text-white px-2 border-[3px] border-[var(--ink)] shadow-[5px_5px_0_var(--ink)]">
                  WORKS
                </span>{" "}
                IN THE REAL WORLD.
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed font-medium opacity-85">
                I&apos;m <strong>{PROFILE.name}</strong>. I build smart AI tools,
                fast websites, and apps that save electricity, help students
                learn, stop hackers, and power real businesses.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#story"
                  className="inline-flex items-center gap-2 border-[2.5px] border-[var(--ink)] bg-[var(--c2)] text-white px-5 py-3 font-mono text-sm font-bold shadow-[5px_5px_0_var(--ink)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition"
                >
                  Start Tour
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://aethel-cloud.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-[2.5px] border-[var(--ink)] bg-white px-4 py-3 font-mono text-sm font-bold shadow-[5px_5px_0_var(--ink)] hover:bg-[var(--c3)] transition"
                >
                  AETHEL
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://moodle-1.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-[2.5px] border-[var(--ink)] bg-white px-4 py-3 font-mono text-sm font-bold shadow-[5px_5px_0_var(--ink)] hover:bg-[var(--c4)] transition"
                >
                  Moodle 2.0
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <DraggableBauhausPlayground />
            </div>
          </div>
        </section>

        <MarqueeStrip />

        {/* Scrollytelling Sticky Chapters */}
        <ScrollytellingSection />

        {/* Projects Archive */}
        <section
          id="archive"
          className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t-[2.5px] border-[var(--ink)]"
        >
          <div className="mb-10">
            <span className="inline-block border-2 border-[var(--ink)] bg-[var(--c1)] text-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest shadow-[3px_3px_0_var(--ink)]">
              02 // Projects Archive
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
              More Apps, Tools &amp; Hackathons
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARCHIVE_BUILDS.map((item, idx) => {
              const tagBg =
                idx % 3 === 0
                  ? "bg-[var(--c3)]"
                  : idx % 3 === 1
                  ? "bg-[var(--c4)]"
                  : "bg-[var(--c1)] text-white";
              return (
                <div
                  key={item.title}
                  className="bauhaus-card p-6 flex flex-col justify-between"
                >
                  <div>
                    <span
                      className={`inline-block border-2 border-[var(--ink)] px-2.5 py-0.5 font-mono text-[11px] font-bold ${tagBg}`}
                    >
                      {item.tag}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-extrabold">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed opacity-85">
                      {item.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Experience & Standing */}
        <section
          id="experience"
          className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t-[2.5px] border-[var(--ink)]"
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block border-2 border-[var(--ink)] bg-[var(--c4)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest shadow-[3px_3px_0_var(--ink)]">
                03 // Experience
              </span>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
                Experience &amp; Education
              </h2>
            </div>
            <div className="border-2 border-[var(--ink)] bg-white px-4 py-2 font-mono text-xs font-bold shadow-[4px_4px_0_var(--c2)]">
              {PROFILE.education}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCES.map((exp) => (
              <div key={exp.org} className="bauhaus-card p-6">
                <div className="flex justify-between items-center gap-2 font-mono text-xs font-bold opacity-70">
                  <span>{exp.org}</span>
                  <span>{exp.period}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-extrabold">
                  {exp.role}
                </h3>
                <p className="mt-2 text-sm opacity-85">{exp.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bold Bauhaus Stamp Footer */}
      <footer className="relative z-10 border-t-[3px] border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--c3)]">
              04 // Contact
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold">
              Let&apos;s build something loud.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 border-2 border-[var(--paper)] bg-[var(--c1)] text-white px-4 py-2 font-mono text-xs font-bold hover:bg-[var(--c3)] hover:text-[var(--ink)] transition"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 border-2 border-[var(--paper)] px-4 py-2 font-mono text-xs font-bold hover:bg-white hover:text-[var(--ink)] transition"
            >
              <Phone className="h-4 w-4" />
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-[var(--paper)] px-4 py-2 font-mono text-xs font-bold hover:bg-white hover:text-[var(--ink)] transition"
            >
              <Code2 className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-[var(--paper)] px-4 py-2 font-mono text-xs font-bold hover:bg-white hover:text-[var(--ink)] transition"
            >
              <Globe className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
