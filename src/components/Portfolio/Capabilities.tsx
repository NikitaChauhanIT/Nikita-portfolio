"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Cpu,
  GraduationCap,
  QrCode,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { usePortfolioCategory } from "@/context/ModeContext";

export const Capabilities: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { category } = usePortfolioCategory();
  const profileCapability =
    PORTFOLIO_DATA.capabilities[activeTab] ?? PORTFOLIO_DATA.capabilities[0];
  const activeCapability =
    category === "profile"
      ? profileCapability
      : PORTFOLIO_DATA.capabilities.find((capability) =>
          category === "ai-ml"
            ? capability.title === "AI/ML"
            : capability.title === "Python",
        ) ?? profileCapability;
  const careerInterests = PORTFOLIO_DATA.stats.find(
    (stat) => stat.label === "Career interests",
  );
  const sectionDescription =
    category === "ai-ml" && careerInterests
      ? `AI/ML interest and career interests in ${careerInterests.detail}.`
      : category === "python"
        ? "Python development focus recorded in the existing profile."
        : "Areas reflected in Nikita's stated profile and education.";

  return (
    <section
      id="skills"
      className="relative z-20 overflow-hidden border-t border-brand-light/10 bg-[#050914] px-6 py-24 sm:px-12 md:px-20 lg:px-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[380px] w-[78vw] -translate-x-1/2 rounded-full bg-brand-orange/[0.07] blur-[150px]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-bright" />
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.22em] text-brand-bright">
                Technical arsenal
              </p>
            </div>
            <h2 className="text-4xl font-black tracking-[-0.035em] text-[#F8FAFC] sm:text-6xl">
              Skills <span className="text-gradient-orange">&amp; Interests.</span>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {sectionDescription}
            </p>
          </div>
        </div>

        {category === "profile" && (
          <div
            role="tablist"
            aria-label="Skill categories"
            className="mb-8 flex flex-wrap gap-2 border-b border-brand-light/10 pb-5"
          >
            {PORTFOLIO_DATA.capabilities.map((cat, idx) => {
              const isActive = activeTab === idx;
              const Icon =
                cat.type === "code"
                  ? Terminal
                  : cat.type === "motion"
                    ? BrainCircuit
                    : GraduationCap;

              return (
                <button
                  key={cat.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(idx)}
                  aria-pressed={isActive}
                  className={`flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-mono font-medium transition-colors ${
                    isActive
                      ? "border-brand-bright/45 bg-brand-orange/15 text-brand-bright"
                      : "border-brand-light/10 bg-white/[0.02] text-[#94A3B8] hover:border-brand-light/25 hover:text-[#F8FAFC]"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>
        )}

        <motion.div
          key={`${category}-${activeCapability.title}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {activeCapability.skills.map((skill, sIdx) => {
            const Icon =
              activeCapability.type === "code"
                ? Code2
                : activeCapability.type === "motion"
                  ? BrainCircuit
                  : GraduationCap;

            return (
              <motion.article
                key={skill.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : sIdx * 0.06,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group min-h-48 rounded-2xl border border-brand-light/10 bg-gradient-to-br from-[#0A1224] to-[#070B16] p-6 shadow-[0_24px_70px_-50px_rgba(59,130,246,0.5)] transition-colors hover:border-brand-bright/35"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-bright/20 bg-brand-orange/10 text-brand-bright">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-brand-bright/80">
                    {activeCapability.type === "education" ? "Education" : "Focus"}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-semibold leading-snug text-[#F8FAFC] transition-colors group-hover:text-brand-bright sm:text-xl">
                  {skill.name}
                </h3>
                <p className="mt-3 text-xs leading-5 text-[#94A3B8]">
                  {skill.note}
                </p>
              </motion.article>
            );
          })}

          {category === "profile" && (
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group min-h-48 rounded-2xl border border-brand-light/10 bg-gradient-to-br from-[#0A1224] to-[#070B16] p-6 shadow-[0_24px_70px_-50px_rgba(59,130,246,0.5)] transition-colors hover:border-brand-bright/35"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-bright/20 bg-brand-orange/10 text-brand-bright">
                <QrCode aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-7 text-lg font-semibold text-[#F8FAFC] transition-colors group-hover:text-brand-bright sm:text-xl">
                QR Code
              </h3>
              <p className="mt-3 text-xs leading-5 text-[#94A3B8]">
                Used in the Smart Attendance System project.
              </p>
            </motion.article>
          )}

          {category === "ai-ml" && careerInterests && (
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group min-h-48 rounded-2xl border border-brand-light/10 bg-gradient-to-br from-[#0A1224] to-[#070B16] p-6 shadow-[0_24px_70px_-50px_rgba(59,130,246,0.5)] transition-colors hover:border-brand-bright/35"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-bright/20 bg-brand-orange/10 text-brand-bright">
                <Sparkles aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-7 text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                {careerInterests.detail}
              </h3>
              <p className="mt-3 text-xs leading-5 text-[#94A3B8]">
                {careerInterests.label}: {careerInterests.value}
              </p>
            </motion.article>
          )}
        </motion.div>
      </div>
    </section>
  );
};
