'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Layers,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import type { CaseStudy } from '@/data/portfolio-data';
import { pickText } from '@/data/portfolio-data';
import { ProjectVisualPreview } from './project-visuals';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
}: CaseStudyModalProps) {
  const { lang } = usePortfolio();
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);

  useEffect(() => {
    setActiveProcessIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={pickText(project.title, lang)}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-slate-900"
          >
            {/* Modal Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 bg-slate-50/80 px-5 py-4 sm:px-7 dark:border-slate-800 dark:bg-slate-950/70">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-code rounded-full bg-blue-600/10 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                    {pickText(project.badge, lang)}
                  </span>
                  <span className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                    {pickText(project.timeframe, lang)}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                  {pickText(project.title, lang)}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-300">
                  {pickText(project.organization, lang)} ·{' '}
                  <span className="text-blue-600 dark:text-blue-400">
                    {pickText(project.role, lang)}
                  </span>
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950 transition-transform hover:scale-105 sm:inline-flex"
                  >
                    <span>Live</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
              {/* Interactive Preview + Metrics */}
              <div className="grid gap-4 md:grid-cols-12">
                <div className="md:col-span-7">
                  <ProjectVisualPreview kind={project.visualKind} />
                </div>
                <div className="grid grid-cols-2 gap-2.5 md:col-span-5">
                  {project.metrics.map((m) => (
                    <div
                      key={m.value}
                      className="flex flex-col justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <span className="font-mono-code text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                        {m.value}
                      </span>
                      <span className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                        {pickText(m.label, lang)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Problem Statement */}
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/50">
                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Target className="h-4 w-4 text-rose-500" />
                  <span>
                    {lang === 'vi'
                      ? 'Bối cảnh & Bài toán Nghiệp vụ (Problem Statement)'
                      : 'Context & Problem Statement'}
                  </span>
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pickText(project.problem, lang)}
                </p>
              </div>

              {/* Interactive BA Process Diagram */}
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>
                    {lang === 'vi'
                      ? 'Sơ đồ Phân tích & Thực thi BA (Chạm từng bước để xem)'
                      : 'Interactive BA Execution Flow (Click a stage)'}
                  </span>
                </h4>

                <div className="mt-3 grid gap-2 sm:grid-cols-4">
                  {project.baProcessSteps.map((step, idx) => {
                    const active = idx === activeProcessIdx;
                    return (
                      <button
                        key={step.artifact}
                        type="button"
                        onClick={() => setActiveProcessIdx(idx)}
                        className={`cursor-pointer rounded-xl border p-3 text-left transition-all ${
                          active
                            ? 'border-blue-500 bg-blue-50/80 shadow-xs dark:border-blue-400 dark:bg-blue-950/50'
                            : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/50'
                        }`}
                      >
                        <span className="font-mono-code block text-[10px] font-bold text-blue-600 dark:text-blue-400">
                          {pickText(step.phase, lang)}
                        </span>
                        <span className="mt-1 block text-xs font-bold text-slate-900 dark:text-white">
                          {pickText(step.title, lang)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProcessIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200/80 bg-blue-50/40 px-4 py-3 dark:border-blue-500/30 dark:bg-blue-950/25"
                  >
                    <p className="flex-1 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                      {pickText(project.baProcessSteps[activeProcessIdx].detail, lang)}
                    </p>
                    <span className="font-mono-code shrink-0 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-blue-700 shadow-xs dark:bg-slate-900 dark:text-blue-300">
                      Artifact: {project.baProcessSteps[activeProcessIdx].artifact}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Approach & Deliverables Grid */}
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <Wrench className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span>
                      {lang === 'vi'
                        ? 'Công việc & Giải pháp đã thực hiện'
                        : 'Actions & Solution Approach'}
                    </span>
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.approach.map((item) => (
                      <li
                        key={item.vi}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                        <span>{pickText(item, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <FileCheck2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        {lang === 'vi' ? 'Sản phẩm Bàn giao (Deliverables)' : 'Key Deliverables'}
                      </span>
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {project.deliverables.map((del) => (
                        <li
                          key={del.vi}
                          className="rounded-lg border border-slate-200/70 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
                        >
                          {pickText(del, lang)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {lang === 'vi' ? 'Kết quả & Giá trị mang lại' : 'Outcomes & Impact'}
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {project.outcomes.map((out) => (
                        <li
                          key={out.vi}
                          className="flex items-start gap-2 text-xs leading-relaxed text-emerald-800 dark:text-emerald-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{pickText(out, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tech & BA Toolstack */}
              <div className="flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <span className="font-mono-code text-xs font-bold text-slate-500 dark:text-slate-400">
                  Tools &amp; Stack:
                </span>
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-code rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer Navigation */}
            <div className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50/80 px-5 py-3 sm:px-7 dark:border-slate-800 dark:bg-slate-950/70">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{lang === 'vi' ? 'Dự án trước' : 'Previous'}</span>
              </button>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <span>{project.liveUrl.replace('https://', '')}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onNavigate('next')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>{lang === 'vi' ? 'Dự án tiếp' : 'Next'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
