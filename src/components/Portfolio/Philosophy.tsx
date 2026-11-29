"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BrainCircuit, Code2, GraduationCap, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const Philosophy: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-20 overflow-hidden border-y border-brand-light/10 bg-[#050914] px-6 py-24 sm:px-12 md:px-20 lg:px-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8rem] top-1/2 h-[420px] w-[520px] -translate-y-1/2 rounded-full bg-brand-orange/[0.12] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-12rem] left-[18%] h-[320px] w-[520px] rounded-full bg-brand-bright/[0.05] blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_340px]"
        >
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-brand-bright" />
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.22em] text-brand-bright">
                About Me
              </p>
            </div>

            <h2 className="text-4xl font-black leading-[0.98] tracking-[-0.035em] text-[#F8FAFC] sm:text-5xl md:text-6xl">
              Nikita Chauhan
              <span className="text-gradient-orange">.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base font-light leading-8 text-[#94A3B8] sm:text-lg md:text-xl">
              Python Developer and AI/ML enthusiast pursuing B.Tech in Information Technology,
              with a Diploma in Information Technology and a strong interest in Python,
              data science, and machine learning.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-light/15 bg-[#0A1224]/70 px-3.5 py-2 text-xs font-mono text-[#CBD5E1]">
                <Code2 aria-hidden="true" className="h-3.5 w-3.5 text-brand-bright" />
                Python Development
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-light/15 bg-[#0A1224]/70 px-3.5 py-2 text-xs font-mono text-[#CBD5E1]">
                <BrainCircuit aria-hidden="true" className="h-3.5 w-3.5 text-brand-bright" />
                AI/ML &amp; Data Science
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-light/15 bg-[#0A1224]/70 px-3.5 py-2 text-xs font-mono text-[#CBD5E1]">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-brand-bright" />
                Surat, Gujarat, India
              </span>
            </div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.7, delay: prefersReducedMotion ? 0 : 0.12 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[280px]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[1.75rem] border border-brand-light/10 bg-brand-orange/[0.04]"
            />
            <div className="relative h-full w-full overflow-hidden rounded-[1.25rem] border border-brand-light/20 bg-[#0A1224] shadow-[0_28px_90px_-38px_rgba(59,130,246,0.55)]">
              <Image
                src="/Nikita-portfolio/images/Profile.png"
                alt="Portrait of Nikita Chauhan"
                fill
                sizes="(max-width: 768px) 280px, (max-width: 1024px) 280px, 340px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050914]/70 via-transparent to-brand-bright/[0.04]"
              />
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-brand-light/10 bg-brand-light/10 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.stats.map((stat, index) => (
            <motion.article
              key={stat.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.07, 0.21),
              }}
              className="group min-h-44 bg-[#050914]/95 p-6 transition-colors hover:bg-[#0A1224]"
            >
              <div className="mb-5 flex items-center justify-between">
                {stat.label === "Undergraduate" || stat.label === "Diploma" ? (
                  <GraduationCap aria-hidden="true" className="h-5 w-5 text-brand-bright" />
                ) : stat.label === "Career interests" ? (
                  <BrainCircuit aria-hidden="true" className="h-5 w-5 text-brand-bright" />
                ) : (
                  <Code2 aria-hidden="true" className="h-5 w-5 text-brand-bright" />
                )}
                <span aria-hidden="true" className="h-1 w-7 rounded-full bg-brand-orange/50 transition-colors group-hover:bg-brand-bright" />
              </div>
              <p className="text-2xl font-black tracking-tight text-[#F8FAFC] sm:text-3xl">
                {stat.value}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-[#CBD5E1]">{stat.label}</h3>
              <p className="mt-2 text-xs leading-5 text-[#94A3B8]">{stat.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
