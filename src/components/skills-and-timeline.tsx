'use client';

import React, { useState } from 'react';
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
  const { lang } = usePortfolio();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Skills Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {pickText(UI_COPY.skillsSection.eyebrow, lang)}
          </span>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {pickText(UI_COPY.skillsSection.title, lang)}
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = SKILL_ICON_MAP[group.icon];
            return (
              <SpotlightCard key={group.id} delay={idx * 0.06} className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                      {pickText(group.title, lang)}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {pickText(group.subtitle, lang)}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {group.items.map((item) => {
                    const isFocused = hoveredSkill === item.name;
                    return (
                      <motion.div
                        key={item.name}
                        onMouseEnter={() => setHoveredSkill(item.name)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        whileHover={{ x: 2 }}
                        className={`rounded-xl border p-3 transition-colors ${
                          isFocused
                            ? 'border-blue-400 bg-blue-50/70 dark:border-blue-500/60 dark:bg-blue-950/40'
                            : 'border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/50'
                        }`}
                      >
                        <p className="font-mono-code text-xs font-bold text-slate-900 dark:text-white">
                          {item.name}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                          {pickText(item.detail, lang)}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Additional FINT Systems (Odoo Internal ERP & MESSIR-NEO Aviation) */}
        <div className="mt-10">
          <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-white">
            {pickText(UI_COPY.skillsSection.otherExpTitle, lang)}
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {ADDITIONAL_EXPERIENCES.map((exp, idx) => (
              <SpotlightCard key={exp.id} delay={idx * 0.06} className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-code rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {exp.organization}
                  </span>
                  <span className="font-mono-code text-xs font-medium text-slate-500 dark:text-slate-400">
                    {exp.timeframe}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                  {pickText(exp.title, lang)}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  {pickText(exp.summary, lang)}
                </p>
                <ul className="mt-3.5 space-y-2">
                  {exp.bullets.map((b) => (
                    <li
                      key={b.vi}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{pickText(b, lang)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tools.map((t) => (
                    <span
                      key={t}
                      className="font-mono-code rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Career & Education Timeline */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {pickText(UI_COPY.timelineSection.eyebrow, lang)}
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {pickText(UI_COPY.timelineSection.title, lang)}
            </h2>
          </motion.div>

          <div className="relative mt-10 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-slate-300 before:to-transparent sm:before:left-6 dark:before:via-slate-700">
            {TIMELINE_ITEMS.map((item, idx) => {
              const Icon = TIMELINE_ICON_MAP[item.type];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative pl-14 sm:pl-16"
                >
                  <span className="absolute top-5 left-1.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-blue-600 text-white shadow-sm sm:left-2.5 dark:border-slate-950">
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <div
                    className={`rounded-2xl border bg-white/95 p-5 shadow-xs transition-colors hover:border-blue-400/50 sm:p-6 dark:bg-slate-900/90 ${
                      item.type !== 'education'
                        ? 'border-slate-200/90 border-l-4 border-l-blue-600 dark:border-slate-800 dark:border-l-blue-500'
                        : 'border-slate-200/70 dark:border-slate-800/80'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-code rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                          {pickText(item.period, lang)}
                        </span>
                        {item.highlight && (
                          <span className="font-mono-code rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                            {pickText(item.highlight, lang)}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {pickText(item.location, lang)}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                      {pickText(item.role, lang)}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 sm:text-sm dark:text-blue-400">
                      {pickText(item.organization, lang)}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {item.points.map((pt) => (
                        <li
                          key={pt.vi}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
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
