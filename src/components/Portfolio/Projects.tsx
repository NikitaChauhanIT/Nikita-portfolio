"use client";

import React, { useCallback, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Boxes,
  BriefcaseBusiness,
  Code2,
  Database,
  Dices,
  ExternalLink,
  Github,
  Library,
  ListTodo,
  QrCode,
} from "lucide-react";
import { PORTFOLIO_DATA, Project } from "@/data/portfolio";
import { ProjectModal } from "@/components/UI/ProjectModal";
import {
  PortfolioCategory,
  usePortfolioCategory,
} from "@/context/ModeContext";

const hasVerifiedDescription = (description: string) =>
  Boolean(description.trim()) &&
  !/(?:to be added|pending verification)/i.test(description);

const projectCategoryTerms: Record<Exclude<PortfolioCategory, "profile">, RegExp> = {
  "ai-ml": /\b(?:ai|artificial intelligence|machine learning|data science)\b/i,
  python: /\bpython\b/i,
};

const belongsToCategory = (project: Project, category: PortfolioCategory) => {
  if (category === "profile") return true;

  const projectDetails = [
    project.title,
    project.category,
    project.description,
    project.longDescription,
    ...project.tags,
  ].join(" ");

  return projectCategoryTerms[category].test(projectDetails);
};

const projectIcons: Record<string, React.ReactNode> = {
  "smart-attendance": <QrCode aria-hidden="true" className="h-6 w-6" />,
  "hardware-shop": <BriefcaseBusiness aria-hidden="true" className="h-6 w-6" />,
  "careerpilot-ai": <Bot aria-hidden="true" className="h-6 w-6" />,
  "todo-list": <ListTodo aria-hidden="true" className="h-6 w-6" />,
  "number-game": <Dices aria-hidden="true" className="h-6 w-6" />,
  "library-catalog": <Library aria-hidden="true" className="h-6 w-6" />,
  "student-database": <Database aria-hidden="true" className="h-6 w-6" />,
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { category } = usePortfolioCategory();
  const closeProject = useCallback(() => setSelectedProject(null), []);
  const visibleProjects = PORTFOLIO_DATA.projects.filter((project) =>
    belongsToCategory(project, category),
  );
  const sectionDescription =
    category === "profile"
      ? "Selected projects with the verified descriptions and technologies currently available."
      : category === "ai-ml"
        ? "Projects explicitly identified as AI/ML-related in the available project data."
        : "Projects with an explicit Python reference in the available project data.";

  return (
    <section
      id="projects"
      className="relative z-20 overflow-hidden border-t border-brand-light/10 bg-[#050914] px-6 py-24 sm:px-12 md:px-20 lg:px-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[82vw] -translate-x-1/2 rounded-full bg-brand-orange/[0.08] blur-[150px]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-bright" />
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.22em] text-brand-bright">
                Selected work
              </p>
            </div>
            <h2 className="text-4xl font-black tracking-[-0.035em] text-[#F8FAFC] sm:text-6xl">
              Projects<span className="text-gradient-orange">.</span>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {sectionDescription}
            </p>
          </div>
          <span className="hidden text-5xl font-black tracking-tight text-brand-light/[0.08] md:block">
            {String(visibleProjects.length).padStart(2, "0")}
          </span>
        </div>

        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const hasDescription = hasVerifiedDescription(project.description);

              return (
                <motion.article
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -16 }}
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.28),
                  }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-light/10 bg-gradient-to-br from-[#0A1224] to-[#070B16] shadow-[0_24px_70px_-50px_rgba(59,130,246,0.5)] transition-colors hover:border-brand-bright/35"
                >
                  <div className="relative m-3 mb-0 min-h-[220px] overflow-hidden rounded-xl border border-brand-light/10 bg-[#050914] sm:min-h-[240px]">
                    <div
                      aria-hidden="true"
                      className="absolute -right-20 -top-16 h-48 w-48 rounded-full bg-brand-orange/[0.16] blur-[55px]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute bottom-[-4rem] left-[30%] h-36 w-36 rounded-full bg-brand-bright/[0.08] blur-[48px]"
                    />
                    <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                        Project {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border border-brand-light/10 bg-[#050914]/80 px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider text-[#94A3B8]">
                        Abstract preview
                      </span>
                    </div>

                    <div className="absolute inset-x-5 bottom-5 top-16">
                      <div className="flex h-full items-stretch overflow-hidden rounded-xl border border-brand-light/12 bg-[#0A1224]/85 shadow-[0_20px_45px_-30px_rgba(96,165,250,0.5)]">
                        <div className="hidden w-12 shrink-0 flex-col items-center gap-3 border-r border-brand-light/10 py-4 sm:flex">
                          <span className="h-2 w-2 rounded-full bg-brand-bright" />
                          <span className="h-1.5 w-5 rounded-full bg-brand-light/20" />
                          <span className="h-1.5 w-5 rounded-full bg-brand-light/10" />
                          <span className="mt-auto h-5 w-5 rounded-md border border-brand-light/15" />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-bright/20 bg-brand-orange/10 text-brand-bright">
                                {projectIcons[project.id] ?? <Boxes aria-hidden="true" className="h-5 w-5" />}
                              </span>
                              <span className="min-w-0 font-mono text-[10px] uppercase tracking-wider text-[#CBD5E1]">
                                {project.category}
                              </span>
                            </div>
                            {project.featured && (
                              <span className="rounded-full border border-brand-bright/20 bg-brand-orange/10 px-2 py-1 text-[9px] font-mono uppercase text-brand-bright">
                                Featured
                              </span>
                            )}
                          </div>
                          <div className="mt-5 grid grid-cols-[1fr_88px] gap-3">
                            <div className="space-y-2 rounded-lg border border-white/[0.05] bg-white/[0.025] p-3">
                              <span className="block h-2 w-3/4 rounded-full bg-brand-light/20" />
                              <span className="block h-1.5 w-full rounded-full bg-brand-light/10" />
                              <span className="block h-1.5 w-5/6 rounded-full bg-brand-light/10" />
                            </div>
                            <div className="rounded-lg border border-brand-bright/10 bg-brand-orange/[0.05] p-3">
                              <span className="block h-8 w-8 rounded-full border border-brand-bright/20 mx-auto" />
                              <span className="mt-2 block h-1.5 w-full rounded-full bg-brand-light/10" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-semibold leading-snug text-[#F8FAFC] transition-colors group-hover:text-brand-bright sm:text-2xl">
                      {project.title}
                    </h3>

                    {hasDescription && (
                      <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                        {project.description}
                      </p>
                    )}

                    {project.tags.length > 0 && (
                      <div
                        aria-label="Technologies"
                        className="mt-5 flex flex-wrap gap-2"
                      >
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-brand-light/10 bg-[#050914]/70 px-2.5 py-1.5 text-xs font-mono text-[#CBD5E1]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-brand-light/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-haspopup="dialog"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-orange px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-brand-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B16]"
                      >
                        View details
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </button>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
                        >
                          <Github aria-hidden="true" className="h-4 w-4" />
                          GitHub
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
                        >
                          <ExternalLink aria-hidden="true" className="h-4 w-4" />
                          Live demo
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
            {visibleProjects.length === 0 && (
              <motion.p
                key={`no-projects-${category}`}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 8 }
                }
                animate={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
                exit={
                  prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                }
                className="col-span-full rounded-2xl border border-white/10 bg-neutral-950/70 px-6 py-10 text-center text-sm text-neutral-400"
              >
                No projects are currently identified as Python-related in the
                verified project data.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={closeProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
