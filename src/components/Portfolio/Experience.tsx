"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const Experience: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative z-20 overflow-hidden border-t border-brand-light/10 bg-[#050914] px-6 py-24 sm:px-12 md:px-20 lg:px-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8rem] top-1/3 h-[400px] w-[500px] rounded-full bg-brand-orange/[0.07] blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65 }}
          className="mb-12 max-w-3xl space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brand-bright" />
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.22em] text-brand-bright">
              Education &amp; Experience
            </p>
          </div>
          <h2 className="text-4xl font-black tracking-[-0.035em] text-[#F8FAFC] sm:text-6xl">
            Education &amp; <span className="text-gradient-orange">Experience.</span>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Education and training information currently available in the portfolio.
          </p>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[11px] top-8 w-px bg-gradient-to-b from-brand-bright/70 via-brand-light/20 to-transparent md:left-[19px]"
          />
          {PORTFOLIO_DATA.experience.map((exp, index) => (
            <motion.div
              key={exp.period}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.08,
              }}
              className="relative grid gap-5 pb-6 pl-12 md:grid-cols-[160px_minmax(0,1fr)] md:gap-8 md:pl-14"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-brand-bright/40 bg-[#050914] md:left-2"
              >
                <span className="h-2 w-2 rounded-full bg-brand-bright shadow-[0_0_12px_rgba(96,165,250,0.8)]" />
              </span>

              <div>
                <span className="inline-flex rounded-full border border-brand-light/15 bg-brand-orange/10 px-3 py-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-brand-bright">
                  {exp.period}
                </span>
                <div className="mt-3 flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                  {exp.studio === "Education" ? (
                    <GraduationCap aria-hidden="true" className="h-3.5 w-3.5 text-brand-bright" />
                  ) : (
                    <Briefcase aria-hidden="true" className="h-3.5 w-3.5 text-brand-bright" />
                  )}
                  {exp.studio}
                </div>
              </div>

              <article className="rounded-2xl border border-brand-light/10 bg-gradient-to-br from-[#0A1224] to-[#070B16] p-5 shadow-[0_24px_70px_-50px_rgba(59,130,246,0.5)] transition-colors hover:border-brand-bright/30 sm:p-7">
                <h3 className="text-xl font-semibold leading-snug text-[#F8FAFC] sm:text-2xl">
                  {exp.role}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#94A3B8]">
                  {exp.studio === "Education"
                    ? exp.role.startsWith("B.Tech")
                      ? "Currently studying Information Technology."
                      : "Diploma in Information Technology completed."
                    : "Additional organization, date and responsibility details are pending verification."}
                </p>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
