'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Landmark, Workflow } from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import { UI_COPY, VALUE_PILLARS, pickText } from '@/data/portfolio-data';
import { SpotlightCard } from './spotlight-card';

const ICON_MAP = {
  workflow: Workflow,
  landmark: Landmark,
  code: Code2,
};

export function ValuePillars() {
  const { lang, role } = usePortfolio();
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const visiblePillars = useMemo(
    () => VALUE_PILLARS.filter((p) => p.roles.includes(role)),
    [role],
  );

  return (
    <section id="capabilities" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {pickText(UI_COPY.pillarsSection.eyebrow, lang)}
          </span>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {pickText(UI_COPY.pillarsSection.title, lang)}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {pickText(UI_COPY.pillarsSection.subtitle, lang)}
          </p>
        </motion.div>

        <div
          className={`mt-10 grid gap-6 ${
            visiblePillars.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          }`}
        >
          {visiblePillars.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon];
            return (
              <SpotlightCard key={pillar.id} delay={idx * 0.06} className="p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[11px] font-bold tracking-wider text-slate-500 dark:text-slate-400">
                    {pickText(pillar.eyebrow, lang)}
                  </span>
                  <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {pickText(pillar.title, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pickText(pillar.description, lang)}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item.vi}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                      <span>{pickText(item, lang)}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Minimal 4-Step BA Workflow Ribbon */}
        <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white/95 p-6 dark:border-slate-800 dark:bg-slate-900/90">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              {pickText(UI_COPY.pillarsSection.workflowTitle, lang)}
            </h3>
            <span className="font-mono-code text-[11px] text-slate-400">
              {lang === 'vi' ? 'Chạm từng bước' : 'Select stage'}
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {UI_COPY.pillarsSection.workflowSteps.map((step, idx) => {
              const isActive = activeStepIdx === idx;
              return (
                <button
                  key={step.step}
                  type="button"
                  onMouseEnter={() => setActiveStepIdx(idx)}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                    isActive
                      ? 'border-blue-500/70 bg-blue-50/50 dark:border-blue-400/60 dark:bg-blue-950/30'
                      : 'border-transparent bg-slate-50/70 hover:border-slate-200 dark:bg-slate-950/40 dark:hover:border-slate-800'
                  }`}
                >
                  <span className="font-mono-code text-xs font-bold text-blue-600 dark:text-blue-400">
                    {step.step}
                  </span>
                  <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    {pickText(step.title, lang)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pickText(step.desc, lang)}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
