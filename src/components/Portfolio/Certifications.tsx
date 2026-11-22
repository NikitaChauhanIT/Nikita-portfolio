"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Award, ExternalLink, FileText, X } from "lucide-react";
import {
  CERTIFICATIONS,
  Certification,
  getCertificationAssetPath,
} from "@/data/certifications";

export const Certifications: React.FC = () => {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certification | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const closePreview = useCallback(() => setSelectedCertificate(null), []);

  useEffect(() => {
    if (!selectedCertificate) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePreview();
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
  }, [closePreview, selectedCertificate]);

  return (
    <section
      id="certifications"
      className="relative z-20 overflow-hidden border-t border-brand-light/10 bg-[#050914] px-6 py-24 sm:px-12 md:px-20 lg:px-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/4 h-[420px] w-[80vw] -translate-x-1/2 rounded-full bg-brand-orange/[0.08] blur-[150px]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brand-bright" />
            <p className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.22em] text-brand-bright">
              <Award aria-hidden="true" className="h-3.5 w-3.5" />
              Professional development
            </p>
          </div>
          <h2 className="text-4xl font-black tracking-[-0.035em] text-[#F8FAFC] sm:text-6xl">
            Certifications <span className="text-gradient-orange">&amp;</span>{" "}
            Achievements<span className="text-gradient-orange">.</span>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Continuous learning, verified skills and professional development.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          layout={!prefersReducedMotion}
        >
          {CERTIFICATIONS.map((certificate, index) => {
            const assetPath = getCertificationAssetPath(certificate.filename);

            return (
              <motion.article
                key={certificate.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 22 }
                }
                whileInView={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.3),
                }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-light/10 bg-gradient-to-br from-[#0A1224] to-[#070B16] shadow-[0_24px_70px_-50px_rgba(59,130,246,0.5)] transition-colors hover:border-brand-bright/35"
              >
                <div className="relative m-4 mb-0 overflow-hidden rounded-xl border border-brand-light/10 bg-[#050914]">
                  {certificate.format === "image" ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(certificate)}
                      aria-label={`Preview certificate: ${certificate.title}`}
                      aria-haspopup="dialog"
                      className="group/preview relative block aspect-[4/3] w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
                    >
                      <Image
                        src={assetPath}
                        alt={`${certificate.title} certificate`}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-contain p-2 transition-transform motion-reduce:transition-none group-hover/preview:scale-[1.02]"
                      />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-8 text-left text-[10px] font-mono uppercase tracking-wider text-neutral-200 opacity-0 transition-opacity motion-reduce:transition-none group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100">
                        Open image preview
                      </span>
                    </button>
                  ) : (
                    <a
                      href={assetPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open PDF certificate: ${certificate.title} (opens in a new tab)`}
                      className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 p-6 text-center transition-colors hover:bg-brand-orange/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-bright/30 bg-brand-orange/10 text-brand-bright">
                        <FileText aria-hidden="true" className="h-8 w-8" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                        PDF certificate
                      </span>
                      <span className="max-w-xs text-sm font-medium leading-relaxed text-neutral-200">
                        {certificate.title}
                      </span>
                    </a>
                  )}
                  <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/10 bg-black/70 px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider text-neutral-300">
                    {certificate.format}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-semibold leading-snug text-[#F8FAFC] sm:text-xl">
                    {certificate.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#CBD5E1]">
                    {certificate.issuer}
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#94A3B8]">
                    {certificate.dateLabel}
                  </p>

                  <div className="mt-auto pt-6">
                    {certificate.format === "image" ? (
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(certificate)}
                        aria-haspopup="dialog"
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-brand-bright/40 bg-brand-orange/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-bright transition-colors hover:border-brand-bright hover:bg-brand-orange hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
                      >
                        View Certificate
                      </button>
                    ) : (
                      <a
                        href={assetPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-brand-bright/40 bg-brand-orange/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-bright transition-colors hover:border-brand-bright hover:bg-brand-orange hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
                      >
                        View Certificate
                        <ExternalLink
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          >
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-[#050914]/90 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-preview-title"
              tabIndex={-1}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 16 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
              className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto overscroll-contain rounded-2xl border border-brand-light/20 bg-[#0A1224] p-4 shadow-[0_32px_100px_-35px_rgba(59,130,246,0.65)] sm:p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="certificate-preview-title"
                    className="text-lg font-semibold text-[#F8FAFC] sm:text-xl"
                  >
                    {selectedCertificate.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    {selectedCertificate.issuer} ·{" "}
                    {selectedCertificate.dateLabel}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closePreview}
                  aria-label="Close certificate preview"
                  className="shrink-0 rounded-full border border-brand-light/15 bg-[#050914]/80 p-2 text-[#94A3B8] transition-colors hover:border-brand-bright/50 hover:bg-brand-orange/15 hover:text-[#F8FAFC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
              <div className="relative h-[min(72vh,900px)] min-h-[240px] w-full overflow-hidden rounded-xl border border-white/10 bg-black/50">
                <Image
                  src={getCertificationAssetPath(selectedCertificate.filename)}
                  alt={`${selectedCertificate.title} certificate`}
                  fill
                  sizes="100vw"
                  priority
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
