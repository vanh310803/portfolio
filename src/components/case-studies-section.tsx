'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import {
  CASE_STUDIES,
  type CaseStudy,
  type ProjectCategory,
  UI_COPY,
  pickText,
} from '@/data/portfolio-data';
import { CaseStudyModal } from './case-study-modal';
import { SpotlightCard } from './spotlight-card';

export function CaseStudiesSection() {
  const { lang, role } = usePortfolio();
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const roleScopedProjects = useMemo(
    () => CASE_STUDIES.filter((p) => p.roles.includes(role)),
    [role],
  );

  const filteredProjects = useMemo(() => {
    if (role !== 'all' || filter === 'all') return roleScopedProjects;
    return roleScopedProjects.filter((p) => p.category === filter);
  }, [role, filter, roleScopedProjects]);

  const selectedProject = useMemo(
    () => CASE_STUDIES.find((p) => p.id === selectedId) ?? null,
    [selectedId],
  );

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const pool = filteredProjects.length > 0 ? filteredProjects : roleScopedProjects;
    const currentIdx = pool.findIndex((p) => p.id === selectedProject.id);
    const nextIdx =
      direction === 'next'
        ? (currentIdx + 1) % pool.length
        : (currentIdx - 1 + pool.length) % pool.length;
    setSelectedId(pool[nextIdx].id);
  };

  const sectionSubtitle =
    role === 'all'
      ? pickText(UI_COPY.projectsSection.subtitle, lang)
      : lang === 'vi'
        ? `Đang lọc hiển thị ${filteredProjects.length} dự án trọng tâm phù hợp nhất với vị trí bạn đang xem. Bấm vào từng thẻ để mở sơ đồ BA và tài liệu chi tiết.`
        : `Showing ${filteredProjects.length} focused case studies matched to this role. Open any card to inspect the interactive BA flow and deliverables.`;

  return (
    <section
      id="projects"
      className="relative border-y border-slate-200/70 bg-slate-100/40 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {pickText(UI_COPY.projectsSection.eyebrow, lang)}
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {pickText(UI_COPY.projectsSection.title, lang)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {sectionSubtitle}
            </p>
          </motion.div>

          {/* Show secondary category filter tabs only in Full Profile ('all') */}
          {role === 'all' && (
            <div className="flex flex-wrap gap-1 rounded-2xl border border-slate-200/90 bg-white/95 p-1 shadow-xs dark:border-slate-800 dark:bg-slate-900/95">
              {UI_COPY.projectsSection.filters.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`relative cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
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
          )}
        </div>

        {/* Clean, Scannable Case Study Cards */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: CaseStudy, idx: number) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, delay: idx * 0.03 }}
                className={idx === 0 && filteredProjects.length % 2 === 1 ? 'md:col-span-2' : ''}
              >
                <SpotlightCard
                  onClick={() => setSelectedId(project.id)}
                  className="h-full cursor-pointer p-6 sm:p-7"
                >
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-code rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          {pickText(project.badge, lang)}
                        </span>
                        <span className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                          {pickText(project.timeframe, lang)}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 sm:text-xl dark:text-white dark:group-hover:text-blue-400">
                        {pickText(project.title, lang)}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {pickText(project.organization, lang)}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {pickText(project.shortSummary, lang)}
                      </p>
                    </div>

                    <div>
                      {/* Clean Inline Metrics Row (No heavy nested boxes) */}
                      <div className="grid grid-cols-3 gap-3 border-y border-slate-100 py-3 dark:border-slate-800">
                        {project.metrics.slice(0, 3).map((m) => (
                          <div key={m.value}>
                            <span className="font-mono-code block text-sm font-extrabold text-slate-900 dark:text-white">
                              {m.value}
                            </span>
                            <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                              {pickText(m.label, lang)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tools.slice(0, 3).map((tool) => (
                            <span
                              key={tool}
                              className="font-mono-code rounded-md bg-slate-100/80 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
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
                              className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline dark:text-amber-300"
                            >
                              <span>Live</span>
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
