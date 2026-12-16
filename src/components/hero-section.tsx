'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Award,
  Check,
  Copy,
  Database,
  FileText,
  Landmark,
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import { PERSONAL_INFO, UI_COPY, pickText } from '@/data/portfolio-data';

export function HeroSection() {
  const { lang, showToast } = usePortfolio();
  const [copiedKey, setCopiedKey] = useState<'phone' | 'email' | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  // Subtle 3D tilt following cursor over the portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 220,
    damping: 24,
  });

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitWrapRef.current) return;
    const rect = portraitWrapRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopy = async (key: 'phone' | 'email', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(
        lang === 'vi'
          ? `Đã sao chép ${key === 'phone' ? 'số điện thoại' : 'Email'}: ${value}`
          : `Copied ${key === 'phone' ? 'phone' : 'email'}: ${value}`,
      );
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      showToast(value);
    }
  };

  return (
    <section
      id="top"
      className="bg-blueprint relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36"
    >
      {/* Ambient gradient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Positioning & Actions */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-xs dark:border-blue-500/30 dark:bg-blue-950/60 dark:text-blue-300"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">{pickText(UI_COPY.hero.availability, lang)}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12] dark:text-white"
            >
              {pickText(UI_COPY.hero.headlinePrefix, lang)}{' '}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-emerald-400">
                {pickText(UI_COPY.hero.headlineAccent, lang)}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
            >
              {pickText(UI_COPY.hero.description, lang)}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition-colors hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <span>{pickText(UI_COPY.hero.primaryCta, lang)}</span>
                <ArrowDownRight className="h-4 w-4" />
              </motion.a>

              <motion.div whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/cv"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-400/50"
                >
                  <FileText className="h-4 w-4" />
                  <span>{pickText(UI_COPY.hero.secondaryCta, lang)}</span>
                </Link>
              </motion.div>

              <motion.a
                href="#consulting"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100/80 dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-900/50"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{pickText(UI_COPY.hero.tertiaryCta, lang)}</span>
              </motion.a>
            </motion.div>

            {/* Quick Contact Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-2.5 text-xs"
            >
              <button
                type="button"
                onClick={() => handleCopy('phone', PERSONAL_INFO.phone)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 font-medium text-slate-700 transition-all hover:border-blue-400 hover:text-blue-600 active:scale-95 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
              >
                <Phone className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                <span className="font-mono-code">{PERSONAL_INFO.phone}</span>
                {copiedKey === 'phone' ? (
                  <Check className="h-3 w-3 text-emerald-500" />
                ) : (
                  <Copy className="h-3 w-3 opacity-50" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('email', PERSONAL_INFO.email)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 font-medium text-slate-700 transition-all hover:border-blue-400 hover:text-blue-600 active:scale-95 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
              >
                <Mail className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                <span className="font-mono-code">{PERSONAL_INFO.email}</span>
                {copiedKey === 'email' ? (
                  <Check className="h-3 w-3 text-emerald-500" />
                ) : (
                  <Copy className="h-3 w-3 opacity-50" />
                )}
              </button>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 font-medium text-slate-700 transition-all hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 font-medium text-slate-700 transition-all hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
              >
                <span className="font-bold text-blue-600 dark:text-blue-400">Zalo</span>
                <span>0329.919.089</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Portrait Frame & Floating Credential Cards */}
          <div className="lg:col-span-5">
            <motion.div
              ref={portraitWrapRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ perspective: 900 }}
              className="relative mx-auto max-w-md"
            >
              <motion.div
                style={{ rotateX, rotateY }}
                className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-900 p-2 shadow-2xl shadow-slate-900/15 dark:border-slate-700/80 dark:shadow-black/50"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={PERSONAL_INFO.portraitSrc}
                    alt={pickText(PERSONAL_INFO.fullName, lang)}
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 420px"
                    className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-white">
                    <div>
                      <p className="text-base font-bold">{pickText(PERSONAL_INFO.fullName, lang)}</p>
                      <p className="text-xs text-slate-200">
                        Business Analyst · Gov, SAP ERP &amp; AI Web
                      </p>
                    </div>
                    <span className="font-mono-code rounded-lg border border-blue-400/40 bg-blue-600/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                      SAP S/4HANA · Gov BA
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Credential Card 1: Gov BA */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 22 }}
                whileHover={{ y: -3, scale: 1.03 }}
                className="glass-panel absolute top-5 -left-3 hidden rounded-2xl border border-slate-200/90 px-3.5 py-2.5 shadow-lg sm:flex sm:items-center sm:gap-2.5 dark:border-slate-700/80"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                  <Landmark className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {pickText(UI_COPY.hero.portraitCards.gov.label, lang)}
                  </p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {pickText(UI_COPY.hero.portraitCards.gov.title, lang)}
                  </p>
                </div>
              </motion.div>

              {/* Floating Credential Card 2: SAP ERP */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, type: 'spring', stiffness: 260, damping: 22 }}
                whileHover={{ y: -3, scale: 1.03 }}
                className="glass-panel absolute top-1/3 -right-4 hidden rounded-2xl border border-slate-200/90 px-3.5 py-2.5 shadow-lg sm:flex sm:items-center sm:gap-2.5 dark:border-slate-700/80"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-600/10 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400">
                  <Database className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {pickText(UI_COPY.hero.portraitCards.sap.label, lang)}
                  </p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {pickText(UI_COPY.hero.portraitCards.sap.title, lang)}
                  </p>
                </div>
              </motion.div>

              {/* Floating Credential Card 3: CURA 50M */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 22 }}
                whileHover={{ y: -3, scale: 1.03 }}
                className="glass-panel absolute -right-2 -bottom-4 flex items-center gap-2.5 rounded-2xl border border-emerald-200 px-3.5 py-2.5 shadow-lg dark:border-emerald-500/40"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <p className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                    <Sparkles className="h-3 w-3" />
                    {pickText(UI_COPY.hero.portraitCards.cura.label, lang)}
                  </p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {pickText(UI_COPY.hero.portraitCards.cura.title, lang)}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* 4-Column Verified KPI Metrics Strip */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UI_COPY.metrics.map((metric, idx) => {
            const accentStyles = {
              violet: {
                bar: 'from-violet-600 to-indigo-500',
                pill: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
              },
              blue: {
                bar: 'from-blue-600 to-sky-500',
                pill: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
              },
              sky: {
                bar: 'from-sky-500 to-cyan-500',
                pill: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
              },
              emerald: {
                bar: 'from-emerald-500 to-teal-500',
                pill: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
              },
            }[metric.accent];

            return (
              <motion.div
                key={metric.value}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28 + idx * 0.07 }}
                whileHover={{ y: -4 }}
                className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-sm transition-all hover:border-blue-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/95"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accentStyles.bar}`}
                />
                <span
                  className={`font-mono-code inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide ${accentStyles.pill}`}
                >
                  {pickText(metric.tag, lang)}
                </span>
                <p className="font-mono-code mt-2.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed font-medium text-slate-600 dark:text-slate-300">
                  {pickText(metric.label, lang)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
