'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import {
  CASE_STUDIES,
  type CaseStudy,
  type ProjectCategory,
  UI_COPY,
  pickText,
} from '@/data/portfolio-data';
import { CaseStudyModal } from './case-study-modal';
import { ProjectVisualPreview } from './project-visuals';
import { SpotlightCard } from './spotlight-card';

const BADGE_CLASSES: Record<CaseStudy['badgeTone'], string> = {
  blue: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
  emerald:
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  amber:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  violet:
    'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30',
  slate:
    'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
};

export function CaseStudiesSection() {
  const { lang } = usePortfolio();
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return CASE_STUDIES;
    return CASE_STUDIES.filter((p) => p.category === filter);
  }, [filter]);

  const selectedProject = useMemo(
    () => CASE_STUDIES.find((p) => p.id === selectedId) ?? null,
    [selectedId],
  );

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const pool = filteredProjects.length > 0 ? filteredProjects : CASE_STUDIES;
    const currentIdx = pool.findIndex((p) => p.id === selectedProject.id);
    const nextIdx =
      direction === 'next'
        ? (currentIdx + 1) % pool.length
        : (currentIdx - 1 + pool.length) % pool.length;
    setSelectedId(pool[nextIdx].id);
  };

  return (
    <section
      id="projects"
      className="relative border-y border-slate-200/70 bg-slate-100/50 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {pickText(UI_COPY.projectsSection.eyebrow, lang)}
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {pickText(UI_COPY.projectsSection.title, lang)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {pickText(UI_COPY.projectsSection.subtitle, lang)}
            </p>
          </motion.div>

          {/* Animated Category Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/90 bg-white/90 p-1.5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
            {UI_COPY.projectsSection.filters.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-slate-900 dark:bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{pickText(tab.label, lang)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className={idx === 0 && filteredProjects.length % 2 === 1 ? 'md:col-span-2' : ''}
              >
                <SpotlightCard
                  onClick={() => setSelectedId(project.id)}
                  className="h-full cursor-pointer p-6 sm:p-7"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      {/* Top Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-mono-code inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                            BADGE_CLASSES[project.badgeTone]
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>{pickText(project.badge, lang)}</span>
                        </span>
                        <span className="font-mono-code text-xs font-medium text-slate-500 dark:text-slate-400">
                          {pickText(project.timeframe, lang)}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                        {pickText(project.title, lang)}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {pickText(project.organization, lang)} · {pickText(project.role, lang)}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {pickText(project.summary, lang)}
                      </p>

                      {/* Key Impact Callout */}
                      <div className="mt-3.5 rounded-r-xl border-l-4 border-blue-600 bg-blue-50/75 px-3.5 py-2.5 text-xs leading-relaxed font-semibold text-slate-800 dark:border-blue-400 dark:bg-blue-950/35 dark:text-slate-100">
                        {pickText(project.keyHighlight, lang)}
                      </div>

                      {/* Embedded Interactive Preview */}
                      <div className="mt-4">
                        <ProjectVisualPreview kind={project.visualKind} compact />
                      </div>
                    </div>

                    {/* Metrics & Actions Footer */}
                    <div>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {project.metrics.map((m) => (
                          <div
                            key={m.value}
                            className="rounded-xl border border-slate-200/70 bg-slate-50/70 px-2.5 py-2 dark:border-slate-800 dark:bg-slate-950/60"
                          >
                            <span className="font-mono-code block text-xs font-extrabold text-slate-900 dark:text-white">
                              {m.value}
                            </span>
                            <span className="block truncate text-[10px] font-medium text-slate-500 dark:text-slate-400">
                              {pickText(m.label, lang)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tools.slice(0, 4).map((tool) => (
                            <span
                              key={tool}
                              className="font-mono-code rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300"
                            >
                              <span>{pickText(UI_COPY.projectsSection.liveSite, lang)}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 transition-transform group-hover:translate-x-0.5 dark:text-blue-400">
                            <span>{pickText(UI_COPY.projectsSection.readDeepDive, lang)}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
