"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Cpu,
  ExternalLink,
  Github,
  ShieldCheck,
  Tag,
  User,
  X,
} from "lucide-react";
import { Project } from "@/data/portfolio";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const titleId = `project-${project.id}-title`;
  const overviewId = `project-${project.id}-overview`;
  const overview = [project.longDescription, project.description].find(
    (value) =>
      Boolean(value.trim()) &&
      !/(?:to be added|pending verification)/i.test(value),
  );
  const hasValidUrl = (url?: string) => {
    if (!url) return false;
    try {
      const parsed = new URL(url);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  };
  const githubUrl = hasValidUrl(project.githubUrl) ? project.githubUrl : undefined;
  const liveUrl = hasValidUrl(project.liveUrl) ? project.liveUrl : undefined;

  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements =
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        event.preventDefault();
        dialogRef.current.focus();
      } else if (!dialogRef.current.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastElement : firstElement).focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
    >
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#050914]/85 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={overview ? overviewId : undefined}
        tabIndex={-1}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.94, y: 20 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.94, y: 20 }
        }
        transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-brand-light/20 bg-[#0A1224] p-5 shadow-[0_32px_100px_-35px_rgba(59,130,246,0.65)] sm:max-h-[86vh] sm:p-8 md:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-orange/10 blur-[100px]"
        />

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-5 top-5 z-10 rounded-full border border-brand-light/15 bg-[#050914]/80 p-2.5 text-[#94A3B8] backdrop-blur-md transition-colors hover:border-brand-bright/50 hover:bg-brand-orange/15 hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light sm:right-7 sm:top-7"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>

        <div className="relative mb-8 space-y-4 pr-12">
          {project.category && (
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-light/15 bg-brand-orange/10 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-brand-bright">
              <Cpu aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{project.category}</span>
            </div>
          )}

          <h3
            id={titleId}
            className="max-w-2xl text-3xl font-black leading-tight tracking-[-0.035em] text-[#F8FAFC] sm:text-4xl md:text-5xl"
          >
            {project.title}
          </h3>

          {(project.year || project.client) && (
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-[#94A3B8]">
              {project.year && (
                <span className="flex items-center gap-1.5">
                  <Calendar
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-brand-bright"
                  />
                  {project.year}
                </span>
              )}
              {project.client && (
                <span className="flex items-center gap-1.5">
                  <User
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-brand-bright"
                  />
                  {project.client}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="relative space-y-7 text-[#CBD5E1]">
          {overview && (
            <div>
              <h4 className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-brand-bright">
                Overview
              </h4>
              <p
                id={overviewId}
                className="max-w-2xl text-base font-light leading-7 text-[#CBD5E1] sm:text-lg sm:leading-8"
              >
                {overview}
              </p>
            </div>
          )}

          {project.metrics.length > 0 && (
            <div>
              <h4 className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-brand-bright">
                Verified highlights
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="flex items-center gap-2.5 rounded-xl border border-brand-light/10 bg-[#050914]/55 p-4 text-sm text-[#F8FAFC]"
                  >
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-4 w-4 flex-shrink-0 text-brand-bright"
                    />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.tags.length > 0 && (
            <div>
              <h4 className="mb-3 text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-brand-bright">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-light/10 bg-[#050914]/70 px-3 py-2 text-xs font-mono text-[#CBD5E1]"
                  >
                    <Tag
                      aria-hidden="true"
                      className="h-3 w-3 text-brand-bright"
                    />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative mt-10 flex flex-col-reverse gap-3 border-t border-brand-light/10 pt-6 sm:flex-row sm:flex-wrap sm:items-center">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-light/15 px-5 py-2.5 text-sm text-[#CBD5E1] transition-colors hover:border-brand-bright/40 hover:bg-brand-orange/10 hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
            >
              <Github aria-hidden="true" className="h-4 w-4" />
              GitHub repository
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-light/15 px-5 py-2.5 text-sm text-[#CBD5E1] transition-colors hover:border-brand-bright/40 hover:bg-brand-orange/10 hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
            >
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              Live demo
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-full bg-brand-orange px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-brand-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1224] sm:ml-auto"
          >
            Close details
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
