"use client";

import React from "react";
import Image from "next/image";
import { motion, MotionValue, useReducedMotion, useTransform, useScroll } from "framer-motion";
import { ArrowDown, ArrowRight, Mail, Terminal, Code2, BrainCircuit, GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useScrolly } from "./ScrollyCanvas";

interface OverlayProps {
  scrollYProgress?: MotionValue<number>;
}

export const Overlay: React.FC<OverlayProps> = ({ scrollYProgress: propScroll }) => {
  const context = useScrolly();
  const { scrollYProgress: fallbackScroll } = useScroll();
  const scrollYProgress = propScroll || context?.scrollYProgress || fallbackScroll;
  const prefersReducedMotion = useReducedMotion();

  // Keep the four scroll-driven scenes while reducing parallax for reduced-motion users.
  const s1Opacity = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 0.9, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.22], prefersReducedMotion ? [0, 0] : [0, -90]);
  const s1Scale = useTransform(scrollYProgress, [0, 0.22], prefersReducedMotion ? [1, 1] : [1, 0.94]);
  const s2Opacity = useTransform(scrollYProgress, [0.22, 0.28, 0.44, 0.5], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.22, 0.32, 0.44, 0.5], prefersReducedMotion ? [0, 0, 0, 0] : [60, 0, 0, -60]);
  const s3Opacity = useTransform(scrollYProgress, [0.5, 0.56, 0.7, 0.76], [0, 1, 1, 0]);
  const s3Y = useTransform(scrollYProgress, [0.5, 0.58, 0.7, 0.76], prefersReducedMotion ? [0, 0, 0, 0] : [60, 0, 0, -60]);
  const s4Opacity = useTransform(scrollYProgress, [0.76, 0.82, 0.94, 0.99], [0, 1, 1, 0]);
  const s4Y = useTransform(scrollYProgress, [0.76, 0.84, 0.94, 0.99], prefersReducedMotion ? [0, 0, 0, 0] : [70, 0, 0, -40]);
  const s4Scale = useTransform(scrollYProgress, [0.8, 0.92], prefersReducedMotion ? [1, 1] : [0.95, 1]);

  const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div id="home" className="relative h-full w-full pointer-events-none select-none">
      {/* Scene 1: premium cinematic introduction */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y, scale: s1Scale }}
        className="absolute inset-0 flex items-center justify-center px-5 py-16 sm:px-10 md:px-16 lg:px-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute left-[12%] top-[18%] h-72 w-72 rounded-full bg-brand-orange/10 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[8%] right-[8%] h-64 w-64 rounded-full bg-brand-bright/10 blur-[110px] motion-safe:animate-pulse" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[minmax(0,1fr)_320px]">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.55, delay: prefersReducedMotion ? 0 : 0.12 }}
              className="mb-5 text-xs font-mono font-semibold uppercase tracking-[0.24em] text-brand-bright sm:text-sm"
            >
              Python Developer <span className="mx-2 text-slate-500">|</span> AI/ML Enthusiast
            </motion.p>

            <h1 className="text-[clamp(3rem,9vw,7.5rem)] font-black leading-[0.86] tracking-[-0.055em] text-[#F8FAFC] sm:text-[clamp(4.75rem,10vw,8rem)]">
              NIKITA
              <span className="block text-gradient-fire">CHAUHAN</span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: prefersReducedMotion ? 0 : 0.32 }}
              className="mt-6 max-w-xl text-sm leading-7 text-[#94A3B8] sm:text-base md:text-lg"
            >
              B.Tech Information Technology student with a Diploma in Information Technology,
              interested in Python development, data science, and machine learning.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: prefersReducedMotion ? 0 : 0.48 }}
              className="pointer-events-auto mt-7 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(59,130,246,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light"
              >
                Explore Projects
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-brand-light/25 bg-[#0A1224]/70 px-6 py-3 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all duration-300 hover:border-brand-bright/60 hover:bg-brand-orange/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light"
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-brand-bright" />
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto aspect-[4/5] w-28 max-w-[260px] md:w-full lg:max-w-[320px]"
          >
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] border border-brand-light/10 bg-brand-orange/5 blur-sm" />
            <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] border border-brand-light/20 bg-[#0A1224] shadow-[0_30px_90px_-35px_rgba(59,130,246,0.55)]">
              <Image
                src="/Nikita-portfolio/images/Profile.png"
                alt="Portrait of Nikita Chauhan"
                fill
                priority
                sizes="(max-width: 1023px) 260px, 320px"
                className="object-cover object-top"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050914]/75 via-transparent to-brand-bright/5" />
            </div>
          </motion.div>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("about")}
          className="pointer-events-auto absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#94A3B8] transition-colors hover:text-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light sm:bottom-8"
          aria-label="Scroll to About section"
        >
          <span>Scroll</span>
          <span className="relative h-9 w-5 rounded-full border border-brand-light/30">
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [2, 18, 2] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand-bright"
            />
          </span>
        </button>
      </motion.div>

      {/* Scene 2: original left-aligned narrative treatment, adapted to Python */}
      <motion.div style={{ opacity: s2Opacity, y: s2Y }} className="absolute inset-0 flex items-center justify-start px-6 sm:px-12 md:px-20 lg:px-28">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-red-400 backdrop-blur-md"><Code2 className="h-3.5 w-3.5" /><span>01 / Python Development</span></div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">PYTHON <br /><span className="text-gradient-fire">DEVELOPER.</span></h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral-300 font-light leading-relaxed max-w-xl">Python Developer.</p>
          <div className="glass-card rounded-xl p-4 border border-red-500/20 max-w-lg space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400"><span className="flex items-center gap-1.5 text-red-400"><Code2 className="h-3 w-3" /><span>PYTHON</span></span><span>DEVELOPMENT</span></div>
            <div className="h-4 bg-neutral-900 rounded flex gap-1 p-0.5 overflow-hidden"><div className="h-full w-1/4 bg-red-600/80 rounded-sm" /><div className="h-full w-2/5 bg-brand-orange/80 rounded-sm" /><div className="h-full w-1/3 bg-amber-500/80 rounded-sm" /></div>
            <div className="h-3 bg-neutral-900 rounded flex gap-0.5 p-0.5 items-center overflow-hidden">{Array.from({ length: 24 }).map((_, i) => <span key={i} style={{ height: `${(i % 5 + 2) * 20}%` }} className="w-1 bg-cyan-500/60 rounded-full" />)}</div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2"><div className="glass-card flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-mono text-neutral-200"><span className="h-1.5 w-1.5 rounded-full bg-red-500" /><span>Python Developer</span></div><div className="glass-card flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-mono text-neutral-200"><span className="h-1.5 w-1.5 rounded-full bg-brand-orange" /><span>Information Technology</span></div></div>
        </div>
      </motion.div>

      {/* Scene 3: original right-aligned narrative treatment, adapted to AI/ML */}
      <motion.div style={{ opacity: s3Opacity, y: s3Y }} className="absolute inset-0 flex items-center justify-end px-6 sm:px-12 md:px-20 lg:px-28 text-right">
        <div className="max-w-2xl space-y-6 flex flex-col items-end">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-cyan-400 backdrop-blur-md"><BrainCircuit className="h-3.5 w-3.5" /><span>02 / Artificial Intelligence &amp; Machine Learning</span></div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">ARTIFICIAL INTELLIGENCE <br /><span className="text-cyan-400">&amp; MACHINE LEARNING.</span></h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral-300 font-light leading-relaxed max-w-xl text-right">AI/ML Enthusiast.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md pt-2">
            <div className="glass-card p-3.5 rounded-xl text-left border border-cyan-500/30 hover:border-cyan-400 transition-colors"><div className="flex items-center gap-2 text-cyan-400 mb-1"><BrainCircuit className="h-4 w-4" /><span className="text-xs font-semibold uppercase tracking-wider text-white">Artificial Intelligence</span></div><p className="text-[11px] text-neutral-400">Area of interest</p></div>
            <div className="glass-card p-3.5 rounded-xl text-left border border-cyan-500/30 hover:border-cyan-400 transition-colors"><div className="flex items-center gap-2 text-cyan-400 mb-1"><Terminal className="h-4 w-4" /><span className="text-xs font-semibold uppercase tracking-wider text-white">Machine Learning</span></div><p className="text-[11px] text-neutral-400">Area of interest</p></div>
          </div>
        </div>
      </motion.div>

      {/* Scene 4: original centered climax, with one CTA. */}
      <motion.div style={{ opacity: s4Opacity, y: s4Y, scale: s4Scale }} className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-orange/40 bg-black/70 px-4 py-1.5 backdrop-blur-lg"><span className="h-2 w-2 rounded-full bg-brand-orange motion-safe:animate-pulse" /><span className="text-xs font-mono uppercase tracking-widest text-brand-orange">03 / Education</span></div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[1.05] drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">INFORMATION <br /><span className="text-gradient-orange">TECHNOLOGY.</span></h2>
          <p className="mx-auto max-w-xl text-base sm:text-lg text-neutral-300 font-light">B.Tech Information Technology Student · Diploma in Information Technology</p>
          <div className="pt-6 flex items-center justify-center"><button onClick={() => scrollToSection("experience")} className="pointer-events-auto group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-red-600 to-brand-orange px-8 py-4 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-white shadow-[0_0_35px_rgba(255,34,0,0.4)] transition-all duration-300 hover:scale-105 active:scale-95"><GraduationCap className="h-4 w-4" /><span>Explore Education</span><ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" /></button></div>
        </div>
      </motion.div>
    </div>
  );
};
