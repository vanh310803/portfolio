'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  Database,
  GraduationCap,
  Layers,
  Rocket,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import {
  ADDITIONAL_EXPERIENCES,
  SKILL_GROUPS,
  TIMELINE_ITEMS,
  UI_COPY,
  pickText,
} from '@/data/portfolio-data';
import { SpotlightCard } from './spotlight-card';

const SKILL_ICON_MAP = {
  layers: Layers,
  database: Database,
  terminal: Terminal,
  sparkles: Sparkles,
};

const TIMELINE_ICON_MAP = {
  work: Briefcase,
  internship: Database,
  startup: Rocket,
  education: GraduationCap,
};

export function SkillsAndTimeline() {
  const { lang, role } = usePortfolio();

  const visibleSkills = useMemo(
    () => SKILL_GROUPS.filter((g) => g.roles.includes(role)),
    [role],
  );

  const visibleAdditional = useMemo(
    () => ADDITIONAL_EXPERIENCES.filter((e) => e.roles.includes(role)),
    [role],
  );

  const visibleTimeline = useMemo(
    () => TIMELINE_ITEMS.filter((t) => t.roles.includes(role)),
    [role],
  );

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {pickText(UI_COPY.skillsSection.eyebrow, lang)}
          </span>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {pickText(UI_COPY.skillsSection.title, lang)}
          </h2>
        </motion.div>

        {/* Clean, Typographic Skills Matrix (no nested bordered boxes) */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleSkills.map((group, idx) => {
            const Icon = SKILL_ICON_MAP[group.icon];
            return (
              <SpotlightCard key={group.id} delay={idx * 0.05} className="p-6">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                      {pickText(group.title, lang)}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {pickText(group.subtitle, lang)}
                    </p>
                  </div>
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                </div>

                <dl className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="font-mono-code shrink-0 text-xs font-bold text-slate-900 dark:text-white">
                        {item.name}
                      </dt>
                      <dd className="text-xs text-slate-600 sm:text-right dark:text-slate-400">
                        {pickText(item.detail, lang)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Additional Domain Experience (shown when relevant to active role) */}
        {visibleAdditional.length > 0 && (
          <div className="mt-10">
            <h3 className="text-sm font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              {pickText(UI_COPY.skillsSection.otherExpTitle, lang)}
            </h3>
            <div className="mt-4 grid gap-5">
              {visibleAdditional.map((exp, idx) => (
                <SpotlightCard key={exp.id} delay={idx * 0.05} className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {exp.organization}
                    </span>
                    <span className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                      {exp.timeframe}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                    {pickText(exp.title, lang)}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {pickText(exp.summary, lang)}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {exp.bullets.map((b) => (
                      <li
                        key={b.vi}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                        <span>{pickText(b, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              ))}
            </div>
          </div>
        )}

        {/* Career & Education Timeline */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl"
          >
            <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {pickText(UI_COPY.timelineSection.eyebrow, lang)}
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {pickText(UI_COPY.timelineSection.title, lang)}
            </h2>
          </motion.div>

          <div className="relative mt-10 space-y-5 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-slate-200 sm:before:left-6 dark:before:bg-slate-800">
            {visibleTimeline.map((item, idx) => {
              const Icon = TIMELINE_ICON_MAP[item.type];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="relative pl-14 sm:pl-16"
                >
                  <span
                    className={`absolute top-5 left-1.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow-xs sm:left-2.5 dark:border-slate-950 ${
                      item.type === 'education'
                        ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        : 'bg-slate-900 text-white dark:bg-blue-600'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-5 transition-colors hover:border-blue-400/50 sm:p-6 dark:border-slate-800 dark:bg-slate-900/90">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-code text-xs font-bold text-blue-600 dark:text-blue-400">
                        {pickText(item.period, lang)}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {pickText(item.location, lang)}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                      {pickText(item.role, lang)}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 sm:text-sm dark:text-slate-400">
                      {pickText(item.organization, lang)}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {item.points.map((pt) => (
                        <li
                          key={pt.vi}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-600" />
                          <span>{pickText(pt, lang)}</span>
                        </li>
                      ))}
                    </ul>

                    {item.collapsedFootnote && (
                      <details className="mt-3 text-[11px] text-slate-400 dark:text-slate-500">
                        <summary className="cursor-pointer select-none transition-colors hover:text-slate-600 dark:hover:text-slate-300">
                          {lang === 'vi' ? 'Thông tin học vụ chi tiết' : 'Academic metadata'}
                        </summary>
                        <p className="font-mono-code mt-1 pl-3 text-[11px] text-slate-500 dark:text-slate-400">
                          {pickText(item.collapsedFootnote, lang)}
                        </p>
                      </details>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
