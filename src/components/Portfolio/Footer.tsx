"use client";

import React from "react";
import { ArrowUp, Github, Linkedin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-20 border-t border-brand-light/10 bg-[#050914] px-6 py-12 sm:px-12 md:px-20 lg:px-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p className="text-lg font-black tracking-tight text-[#F8FAFC]">{PORTFOLIO_DATA.hero.name}</p>
            <p className="mt-2 text-xs font-mono uppercase tracking-[0.16em] text-brand-bright">
              Python Developer | AI/ML Enthusiast
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-[#94A3B8]">
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Projects", "#projects"],
              ["Certifications", "#certifications"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="transition-colors hover:text-brand-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-brand-light/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Nikita Chauhan. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="rounded-lg p-2 text-[#94A3B8] transition-colors hover:bg-brand-orange/10 hover:text-brand-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
            >
              <Linkedin aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="rounded-lg p-2 text-[#94A3B8] transition-colors hover:bg-brand-orange/10 hover:text-brand-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
            >
              <Github aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-light/15 px-4 text-[#94A3B8] transition-colors hover:border-brand-bright/40 hover:text-brand-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
