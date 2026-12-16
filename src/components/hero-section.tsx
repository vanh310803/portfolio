'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText, Share2 } from 'lucide-react';
import { type AudienceRole, usePortfolio } from '@/context/portfolio-context';
import { PERSONAL_INFO, ROLE_PROFILES, pickText } from '@/data/portfolio-data';

const ROLE_ORDER: AudienceRole[] = ['all', 'gov', 'erp', 'sap'];

export function HeroSection() {
  const { lang, role, setRole, showToast } = usePortfolio();
  const profile = ROLE_PROFILES[role];
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 200,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 200,
    damping: 26,
  });

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitWrapRef.current) return;
    const rect = portraitWrapRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(
        lang === 'vi'
          ? `Đã sao chép link góc nhìn "${pickText(profile.tabLabel, lang)}"`
          : `Copied "${pickText(profile.tabLabel, lang)}" profile link`,
      );
    } catch {
      showToast(window.location.href);
    }
  };

  const cvHref = role === 'all' ? '/cv' : `/cv?role=${role}`;

  return (
    <section
      id="top"
      className="bg-blueprint relative overflow-hidden pt-26 pb-16 sm:pt-30 sm:pb-20"
    >
      {/* Subtle single ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-blue-500/8 blur-3xl dark:bg-blue-500/14"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Role-Adaptive Lens Switcher Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-9 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/90 p-2 shadow-xs backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              {lang === 'vi' ? 'Góc nhìn:' : 'View for:'}
            </span>
            {ROLE_ORDER.map((rKey) => {
              const active = role === rKey;
              return (
                <button
                  key={rKey}
                  type="button"
                  onClick={() => setRole(rKey)}
                  className={`relative cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="role-switcher-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-slate-900 dark:bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{pickText(ROLE_PROFILES[rKey].tabLabel, lang)}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{lang === 'vi' ? 'Chép link vị trí này' : 'Copy role link'}</span>
          </button>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clean, Tailored Copy */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${role}-${lang}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <span className="font-mono-code inline-flex items-center gap-2 text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                  <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>{pickText(profile.audienceTag, lang)}</span>
                </span>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.14] dark:text-white">
                  {pickText(profile.headlinePrefix, lang)}{' '}
                  <span className="text-blue-600 dark:text-blue-400">
                    {pickText(profile.headlineAccent, lang)}
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300">
                  {pickText(profile.description, lang)}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Clean 2-Button CTA Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                href="#projects"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <span>
                  {lang === 'vi' ? 'Xem Case Study phù hợp' : 'View Relevant Case Studies'}
                </span>
                <ArrowDownRight className="h-4 w-4" />
              </motion.a>

              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href={cvHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500/60 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <FileText className="h-4 w-4" />
                  <span>
                    {lang === 'vi' ? 'Mở CV theo vị trí này' : 'Open Tailored CV'}
                  </span>
                </Link>
              </motion.div>
            </div>

            {/* Minimal Single-Line Contact Bar */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(PERSONAL_INFO.phone);
                  showToast(`Copied: ${PERSONAL_INFO.phone}`);
                }}
                className="font-mono-code cursor-pointer transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                {PERSONAL_INFO.phone}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(PERSONAL_INFO.email);
                  showToast(`Copied: ${PERSONAL_INFO.email}`);
                }}
                className="font-mono-code cursor-pointer transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                {PERSONAL_INFO.email}
              </button>
              <span aria-hidden="true">·</span>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                LinkedIn ↗
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PERSONAL_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                Zalo ↗
              </a>
            </div>
          </div>

          {/* Right Column: Clean, Uncluttered Editorial Portrait */}
          <div className="lg:col-span-5">
            <motion.div
              ref={portraitWrapRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              style={{ perspective: 900 }}
              className="mx-auto max-w-sm lg:max-w-md"
            >
              <motion.div
                style={{ rotateX, rotateY }}
                className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-slate-900/8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={PERSONAL_INFO.portraitSrc}
                    alt={pickText(PERSONAL_INFO.fullName, lang)}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 400px"
                    className="object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                  <div className="absolute inset-x-5 bottom-4 text-white">
                    <p className="text-base font-bold tracking-tight">
                      {pickText(PERSONAL_INFO.fullName, lang)}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-200">
                      {pickText(profile.portraitSubtitle, lang)}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Clean Monochrome Role-Tailored Metrics Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${role}-metrics`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {profile.metrics.map((metric) => (
              <div
                key={metric.value}
                className="rounded-2xl border border-slate-200/90 bg-white/95 p-5 transition-colors hover:border-blue-400/50 dark:border-slate-800 dark:bg-slate-900/90"
              >
                <p className="font-mono-code text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {pickText(metric.label, lang)}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
