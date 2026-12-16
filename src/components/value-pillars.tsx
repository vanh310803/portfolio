'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Code2, Landmark, Workflow } from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import { UI_COPY, VALUE_PILLARS, pickText } from '@/data/portfolio-data';
import { SpotlightCard } from './spotlight-card';

const ICON_MAP = {
  workflow: Workflow,
  landmark: Landmark,
  code: Code2,
};

export function ValuePillars() {
  const { lang } = usePortfolio();
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  return (
    <section id="capabilities" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {pickText(UI_COPY.pillarsSection.eyebrow, lang)}
          </span>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {pickText(UI_COPY.pillarsSection.title, lang)}
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {pickText(UI_COPY.pillarsSection.subtitle, lang)}
          </p>
        </motion.div>

        {/* 3 Value Pillars Bento */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VALUE_PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon];
            return (
              <SpotlightCard key={pillar.id} delay={idx * 0.08} className="p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[11px] font-bold tracking-wider text-blue-600 dark:text-blue-400">
                    {pickText(pillar.eyebrow, lang)}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-blue-500/15 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                  {pickText(pillar.title, lang)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pickText(pillar.description, lang)}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item.vi}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{pickText(item, lang)}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Interactive 4-Step BA Execution Blueprint */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900/90"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-white">
              {pickText(UI_COPY.pillarsSection.workflowTitle, lang)}
            </h3>
            <span className="font-mono-code rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {lang === 'vi' ? 'Di chuột hoặc chạm để xem chi tiết' : 'Hover or tap a stage'}
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {UI_COPY.pillarsSection.workflowSteps.map((step, idx) => {
              const isActive = activeStepIdx === idx;
              return (
                <motion.button
                  key={step.step}
                  type="button"
                  onMouseEnter={() => setActiveStepIdx(idx)}
                  onClick={() => setActiveStepIdx(idx)}
                  whileTap={{ scale: 0.98 }}
                  className={`relative flex cursor-pointer flex-col rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? 'border-blue-500 bg-blue-50/70 shadow-sm dark:border-blue-500/70 dark:bg-blue-950/40'
                      : 'border-slate-200/80 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono-code rounded-lg px-2 py-0.5 text-xs font-bold ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {step.step}
                    </span>
                    {idx < 3 && (
                      <ArrowRight
                        className={`hidden h-4 w-4 lg:block ${
                          isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'
                        }`}
                      />
                    )}
                  </div>
                  <p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                    {pickText(step.title, lang)}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pickText(step.desc, lang)}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
