"use client";

import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Flame, Film, Terminal, Sparkles, Menu, X } from "lucide-react";
import { SoundButton } from "@/components/UI/SoundManager";
import {
  PortfolioCategory,
  usePortfolioCategory,
} from "@/context/ModeContext";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { category, setCategory } = usePortfolioCategory();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let animationFrame = 0;

    const updateActiveSection = () => {
      const activationLine = window.innerHeight * 0.35;
      let currentHref = navItems[0].href;

      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentHref = item.href;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        currentHref = navItems[navItems.length - 1].href;
      }

      setActiveHref(currentHref);
    };

    const handleScroll = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateActiveSection();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuButtonRef.current?.focus();
      }
    };

    const firstLink =
      mobileMenuRef.current?.querySelector<HTMLElement>("button, a");
    firstLink?.focus();

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };

    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  const categoryItems: {
    value: PortfolioCategory;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { value: "profile", label: "Profile", icon: <Sparkles aria-hidden="true" className="h-3.5 w-3.5" /> },
    { value: "ai-ml", label: "AI/ML", icon: <Film aria-hidden="true" className="h-3.5 w-3.5" /> },
    { value: "python", label: "Python", icon: <Terminal aria-hidden="true" className="h-3.5 w-3.5" /> },
  ];

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-0 z-40 flex justify-center px-3 py-3 sm:px-5 sm:py-4">
      <nav
        aria-label="Main navigation"
        className={`pointer-events-auto flex w-full max-w-7xl items-center justify-between gap-3 rounded-2xl border px-3 py-2 transition-all duration-500 sm:px-4 ${
          scrolled
            ? "border-brand-light/20 bg-[#050914]/90 shadow-[0_14px_50px_-24px_rgba(59,130,246,0.55)] backdrop-blur-xl"
            : "border-brand-light/12 bg-[#050914]/65 shadow-[0_10px_35px_-25px_rgba(59,130,246,0.35)] backdrop-blur-lg"
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          aria-label="Nikita portfolio home"
          className="flex shrink-0 items-center gap-2 rounded-lg px-1 py-1 text-sm font-mono font-bold uppercase tracking-[0.14em] text-[#F8FAFC] transition-colors hover:text-brand-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light"
        >
          <Flame aria-hidden="true" className="h-4 w-4 text-brand-bright" />
          <span className="font-display">NIKITA</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
          <div className="flex items-center gap-0.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-1">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveHref(item.href)}
                  className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[11px] font-mono transition-colors xl:px-3 xl:text-xs ${
                    isActive
                      ? "text-brand-bright"
                      : "text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F8FAFC]"
                  } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : "desktop-nav-active"}
                      className="absolute inset-x-2 -bottom-0.5 h-px rounded-full bg-brand-bright shadow-[0_0_10px_rgba(96,165,250,0.8)]"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Portfolio category"
            className="hidden items-center rounded-xl border border-white/[0.06] bg-white/[0.025] p-1 lg:flex"
          >
            {categoryItems.map((item) => {
              const isActive = category === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setCategory(item.value)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-8 items-center gap-1.5 rounded-lg px-2.5 text-[10px] font-mono uppercase tracking-wide transition-colors ${
                    isActive
                      ? "bg-brand-orange/15 text-brand-bright"
                      : "text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F8FAFC]"
                  } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </div>

          <SoundButton />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#94A3B8] transition-colors hover:border-brand-light/30 hover:bg-brand-orange/10 hover:text-[#F8FAFC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light lg:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            ref={mobileMenuButtonRef}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Vertical navigation menu */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            id="mobile-navigation"
            className="pointer-events-auto absolute left-3 right-3 top-[calc(100%+0.25rem)] mx-auto flex max-h-[calc(100vh-5.5rem)] w-auto max-w-md flex-col gap-4 overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl border border-brand-light/20 bg-[#050914]/95 p-4 shadow-[0_24px_70px_-28px_rgba(59,130,246,0.55)] backdrop-blur-2xl sm:left-5 sm:right-5 sm:p-5 lg:hidden"
          >
            {/* Portfolio modes */}
            <div role="group" aria-label="Portfolio category" className="grid grid-cols-3 gap-2">
              {categoryItems.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setCategory(item.value)}
                  aria-pressed={category === item.value}
                  className={`flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[10px] font-mono uppercase tracking-[0.12em] transition-colors ${
                    category === item.value
                      ? "border-brand-bright/50 bg-brand-orange/15 text-brand-bright"
                      : "border-white/[0.08] bg-white/[0.02] text-[#94A3B8] hover:border-brand-light/25 hover:text-[#F8FAFC]"
                  } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>

            <div className="h-px bg-white/10" />

            <div
              role="navigation"
              aria-label="Portfolio sections"
              className="grid gap-1"
            >
              {navItems.map((item) => {
                const isActive = activeHref === item.href;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setActiveHref(item.href);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex min-h-11 items-center justify-between rounded-xl border px-4 py-2 text-sm font-mono transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light ${
                      isActive
                        ? "border-brand-bright/35 bg-brand-orange/10 font-semibold text-brand-bright"
                        : "border-transparent text-[#94A3B8] hover:border-brand-light/10 hover:bg-white/[0.04] hover:text-[#F8FAFC]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-bright shadow-[0_0_10px_rgba(96,165,250,0.8)]" />}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
