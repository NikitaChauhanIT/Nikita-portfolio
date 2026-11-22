"use client";

import React, { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { RESUME_FILENAME, RESUME_PATH } from "@/lib/site";

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};

    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!subject.trim()) nextErrors.subject = "Please enter a subject.";
    if (!message.trim()) nextErrors.message = "Please enter a message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("");
      return;
    }

    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    const mailto = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
    setStatus("Opening your email app. No message is sent until you send it there.");
    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      className="relative z-20 overflow-hidden border-t border-brand-light/10 bg-[#050914] px-6 py-24 sm:px-12 md:px-20 lg:px-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10rem] left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-orange/[0.09] blur-[150px]"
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
            <p className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.22em] text-brand-bright">
              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              Contact
            </p>
          </div>
          <h2 className="text-4xl font-black tracking-[-0.035em] text-[#F8FAFC] sm:text-6xl">
            Let&apos;s connect<span className="text-gradient-orange">.</span>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Reach out by email or connect through LinkedIn and GitHub.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="rounded-2xl border border-brand-light/10 bg-gradient-to-br from-[#0A1224] to-[#070B16] p-5 transition-colors hover:border-brand-bright/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
            >
              <Mail aria-hidden="true" className="mb-4 h-5 w-5 text-brand-bright" />
              <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#94A3B8]">Email</span>
              <span className="mt-2 block break-words text-sm text-[#F8FAFC]">{PORTFOLIO_DATA.contact.email}</span>
            </a>
            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-brand-light/10 bg-gradient-to-br from-[#0A1224] to-[#070B16] p-5 transition-colors hover:border-brand-bright/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
            >
              <Linkedin aria-hidden="true" className="mb-4 h-5 w-5 text-brand-bright" />
              <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#94A3B8]">LinkedIn</span>
              <span className="mt-2 block text-sm text-[#F8FAFC]">View profile</span>
            </a>
            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-brand-light/10 bg-gradient-to-br from-[#0A1224] to-[#070B16] p-5 transition-colors hover:border-brand-bright/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
            >
              <Github aria-hidden="true" className="mb-4 h-5 w-5 text-brand-bright" />
              <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#94A3B8]">GitHub</span>
              <span className="mt-2 block text-sm text-[#F8FAFC]">View profile</span>
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-brand-light/10 bg-[#0A1224]/75 p-5 shadow-[0_24px_70px_-50px_rgba(59,130,246,0.55)] backdrop-blur-md sm:p-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-mono text-[#CBD5E1]">Name</label>
                <input
                  id="contact-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className="min-h-12 w-full rounded-xl border border-brand-light/10 bg-[#050914] px-4 text-sm text-[#F8FAFC] outline-none transition-colors placeholder:text-[#64748B] focus:border-brand-bright/50 focus:ring-2 focus:ring-brand-bright/15"
                  placeholder="Your name"
                />
                {errors.name && <p id="contact-name-error" className="mt-2 text-xs text-red-300">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs font-mono text-[#CBD5E1]">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className="min-h-12 w-full rounded-xl border border-brand-light/10 bg-[#050914] px-4 text-sm text-[#F8FAFC] outline-none transition-colors placeholder:text-[#64748B] focus:border-brand-bright/50 focus:ring-2 focus:ring-brand-bright/15"
                  placeholder="you@example.com"
                />
                {errors.email && <p id="contact-email-error" className="mt-2 text-xs text-red-300">{errors.email}</p>}
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="contact-subject" className="mb-2 block text-xs font-mono text-[#CBD5E1]">Subject</label>
              <input
                id="contact-subject"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                className="min-h-12 w-full rounded-xl border border-brand-light/10 bg-[#050914] px-4 text-sm text-[#F8FAFC] outline-none transition-colors placeholder:text-[#64748B] focus:border-brand-bright/50 focus:ring-2 focus:ring-brand-bright/15"
                placeholder="What would you like to discuss?"
              />
              {errors.subject && <p id="contact-subject-error" className="mt-2 text-xs text-red-300">{errors.subject}</p>}
            </div>
            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block text-xs font-mono text-[#CBD5E1]">Message</label>
              <textarea
                id="contact-message"
                rows={6}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className="w-full resize-y rounded-xl border border-brand-light/10 bg-[#050914] px-4 py-3 text-sm leading-6 text-[#F8FAFC] outline-none transition-colors placeholder:text-[#64748B] focus:border-brand-bright/50 focus:ring-2 focus:ring-brand-bright/15"
                placeholder="Write your message..."
              />
              {errors.message && <p id="contact-message-error" className="mt-2 text-xs text-red-300">{errors.message}</p>}
            </div>
            {status && (
              <p role="status" className="mt-4 rounded-xl border border-brand-bright/20 bg-brand-orange/10 px-4 py-3 text-xs text-[#CBD5E1]">
                {status}
              </p>
            )}
            <button
              type="submit"
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(59,130,246,0.75)] transition-all hover:-translate-y-0.5 hover:bg-brand-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light sm:w-auto"
            >
              Open Email App
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </form>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand-light/20 px-6 py-3 text-sm font-semibold text-[#CBD5E1] transition-colors hover:border-brand-bright/50 hover:text-[#F8FAFC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light">
            Explore Projects
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <a href={RESUME_PATH} download={RESUME_FILENAME} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand-bright/30 bg-brand-orange/10 px-6 py-3 text-sm font-semibold text-brand-bright transition-colors hover:bg-brand-orange hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light">
            <Download aria-hidden="true" className="h-4 w-4" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};
