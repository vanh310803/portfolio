'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Watch,
} from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import type { ProjectVisualKind } from '@/data/portfolio-data';

const CURA_FOODS = [
  {
    id: 'rice',
    label: { vi: 'Cơm trắng', en: 'White Rice' },
    gi: 73,
    tier: { vi: 'GI Cao · Cảnh báo', en: 'High GI · Caution' },
    advice: {
      vi: 'Nên giảm 1/3 khẩu phần & ăn kèm rau xanh trước.',
      en: 'Reduce portion by 1/3 & pair with leafy fiber first.',
    },
    barClass: 'bg-rose-500',
    badgeClass: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
  },
  {
    id: 'sweet-potato',
    label: { vi: 'Khoai lang', en: 'Sweet Potato' },
    gi: 54,
    tier: { vi: 'GI Trung bình', en: 'Medium GI' },
    advice: {
      vi: 'Phù hợp bữa phụ, ưu tiên hấp thay vì nướng mật.',
      en: 'Good complex carb; prefer steamed over roasted.',
    },
    barClass: 'bg-amber-500',
    badgeClass: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  },
  {
    id: 'chicken-greens',
    label: { vi: 'Ức gà & Rau', en: 'Chicken & Greens' },
    gi: 15,
    tier: { vi: 'GI Thấp · An toàn', en: 'Low GI · Safe' },
    advice: {
      vi: 'Ổn định đường huyết tốt, lý tưởng cho bữa chính.',
      en: 'Minimal glycemic spike — ideal daily meal choice.',
    },
    barClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  },
];

export function ProjectVisualPreview({
  kind,
  compact = false,
}: {
  kind: ProjectVisualKind;
  compact?: boolean;
}) {
  const { lang } = usePortfolio();
  const [selectedFoodIdx, setSelectedFoodIdx] = useState(2);
  const [inoxMode, setInoxMode] = useState<'after' | 'before'>('after');
  const [watchAiStep, setWatchAiStep] = useState<'parsed' | 'raw'>('parsed');

  if (kind === 'cura-phone') {
    const food = CURA_FOODS[selectedFoodIdx];
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="rounded-xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 p-3.5 dark:border-emerald-500/25 dark:from-emerald-950/40 dark:via-slate-900 dark:to-teal-950/30"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-code inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
            <Camera className="h-3.5 w-3.5" />
            <span>Flutter + GPT Vision GI Scanner</span>
          </span>
          <span className="font-mono-code rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
            50M Funded
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {CURA_FOODS.map((item, idx) => {
            const active = idx === selectedFoodIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedFoodIdx(idx)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all ${
                  active
                    ? 'bg-slate-900 text-white shadow-xs dark:bg-emerald-500 dark:text-slate-950'
                    : 'bg-white/80 text-slate-600 hover:bg-white dark:bg-slate-800/80 dark:text-slate-300'
                }`}
              >
                {item.label[lang]}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={food.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-2.5 rounded-lg border border-slate-200/80 bg-white/95 p-2.5 dark:border-slate-700/70 dark:bg-slate-950/80"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono-code text-lg font-extrabold text-slate-900 dark:text-white">
                  GI {food.gi}
                </span>
                <span className="text-[11px] text-slate-500">/ 100</span>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${food.badgeClass}`}>
                {food.tier[lang]}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${food.gi}%` }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className={`h-full rounded-full ${food.barClass}`}
              />
            </div>
            {!compact && (
              <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                {food.advice[lang]}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  if (kind === 'watch-luxury') {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="rounded-xl border border-amber-500/30 bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-900 p-3.5 text-slate-100"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-code inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
            <Watch className="h-3.5 w-3.5" />
            <span>Smart Paste AI · &lt;60s</span>
          </span>
          <div className="flex rounded-lg bg-white/10 p-0.5 text-[10px] font-semibold">
            <button
              type="button"
              onClick={() => setWatchAiStep('raw')}
              className={`cursor-pointer rounded-md px-2 py-0.5 transition-colors ${
                watchAiStep === 'raw' ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
              }`}
            >
              {lang === 'vi' ? 'Tin Zalo/FB' : 'Raw Post'}
            </button>
            <button
              type="button"
              onClick={() => setWatchAiStep('parsed')}
              className={`cursor-pointer rounded-md px-2 py-0.5 transition-colors ${
                watchAiStep === 'parsed' ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
              }`}
            >
              {lang === 'vi' ? 'AI Chuẩn hóa' : 'AI Parsed'}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {watchAiStep === 'raw' ? (
            <motion.div
              key="raw"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2.5 rounded-lg border border-white/10 bg-black/40 p-2.5 font-mono-code text-[11px] leading-relaxed text-slate-300"
            >
              “Omega Seamaster Planet Ocean 600M 42mm nguyên zin fullbox 94tr8 xem hàng HN...”
            </motion.div>
          ) : (
            <motion.div
              key="parsed"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]"
            >
              <div className="rounded-lg bg-white/10 px-2.5 py-1.5">
                <span className="block text-[9px] text-slate-400">Brand / Size</span>
                <span className="font-semibold text-amber-300">Omega · 42mm</span>
              </div>
              <div className="rounded-lg bg-white/10 px-2.5 py-1.5">
                <span className="block text-[9px] text-slate-400">Price / Condition</span>
                <span className="font-semibold text-emerald-300">94.8M · Fullbox</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (kind === 'inox-erp') {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="rounded-xl border border-amber-200/80 bg-gradient-to-br from-amber-50/70 via-white to-slate-50 p-3.5 dark:border-amber-500/25 dark:from-amber-950/25 dark:via-slate-900 dark:to-slate-900"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-code text-[11px] font-bold text-amber-700 dark:text-amber-300">
            Zero-Jargon B2B Proposal
          </span>
          <div className="flex rounded-lg bg-slate-200/70 p-0.5 text-[10px] font-semibold dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setInoxMode('before')}
              className={`cursor-pointer rounded-md px-2 py-0.5 ${
                inoxMode === 'before'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              As-Is
            </button>
            <button
              type="button"
              onClick={() => setInoxMode('after')}
              className={`cursor-pointer rounded-md px-2 py-0.5 ${
                inoxMode === 'after'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              To-Be
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {inoxMode === 'before' ? (
            <motion.div
              key="before"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-2.5 rounded-lg border border-rose-200 bg-rose-50/80 p-2.5 text-[11px] text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-300"
            >
              {lang === 'vi'
                ? 'Sổ giấy + Excel rời rạc · Thuật ngữ Nợ/Có khó hiểu · Rối công nợ đại lý & tiền vật tư gia công.'
                : 'Scattered notebooks · Intimidating accounting terms · Blurred dealer debt & fabrication cashflow.'}
            </motion.div>
          ) : (
            <motion.div
              key="after"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-2.5 grid grid-cols-4 gap-1.5 text-center text-[10px] font-semibold"
            >
              {[
                { vi: '1. Nhập Inox', en: '1. Supply In' },
                { vi: '2. Gia công', en: '2. Fabricate' },
                { vi: '3. Đại lý', en: '3. Dealers' },
                { vi: '4. Thu–Chi', en: '4. Cashbook' },
              ].map((step) => (
                <div
                  key={step.vi}
                  className="rounded-lg border border-amber-200 bg-white px-1.5 py-2 text-slate-800 dark:border-amber-500/30 dark:bg-slate-950/80 dark:text-slate-200"
                >
                  {step[lang]}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (kind === 'gov-architecture') {
    return (
      <div className="rounded-xl border border-blue-200/80 bg-gradient-to-br from-blue-50/80 via-white to-slate-50 p-3.5 dark:border-blue-500/25 dark:from-blue-950/30 dark:via-slate-900 dark:to-slate-900">
        <div className="flex items-center justify-between text-[11px] font-bold text-blue-700 dark:text-blue-400">
          <span className="font-mono-code inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            <span>Single Source of Truth Architecture</span>
          </span>
          <span className="font-mono-code">v0.2</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-1.5 text-[10px] font-semibold">
          <div className="flex-1 rounded-lg border border-slate-200 bg-white p-2 text-center dark:border-slate-700 dark:bg-slate-950/80">
            <span className="block font-mono-code text-xs font-extrabold text-slate-900 dark:text-white">
              228
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              {lang === 'vi' ? 'Biểu mẫu cũ' : 'Legacy Forms'}
            </span>
          </div>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-blue-500" />
          <div className="flex-1 rounded-lg border border-blue-300 bg-blue-600 p-2 text-center text-white">
            <span className="block font-mono-code text-xs font-extrabold">24 URD</span>
            <span className="text-blue-100">210 Use Cases</span>
          </div>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-blue-500" />
          <div className="flex-1 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-center dark:border-emerald-500/30 dark:bg-emerald-950/40">
            <span className="block font-mono-code text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
              Demo + E2E
            </span>
            <span className="text-emerald-700/80 dark:text-emerald-400">
              {lang === 'vi' ? 'Chốt UBND' : 'Gov Sign-off'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'eform-pipeline') {
    return (
      <div className="rounded-xl border border-violet-200/80 bg-gradient-to-br from-violet-50/80 via-white to-slate-50 p-3.5 dark:border-violet-500/25 dark:from-violet-950/30 dark:via-slate-900 dark:to-slate-900">
        <div className="flex items-center justify-between text-[11px] font-bold text-violet-700 dark:text-violet-400">
          <span className="font-mono-code inline-flex items-center gap-1.5">
            <FileCode2 className="h-3.5 w-3.5" />
            <span>DVC ↔ Licensing Sync Pipeline</span>
          </span>
          <span className="font-mono-code">JSON + API</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-1 text-[10px] font-semibold">
          {[
            { top: '312 eForms', sub: 'JSON & API' },
            { top: 'Mapping', sub: 'Tần số / VHF' },
            { top: '16 GP + TBP', sub: 'Cấp phép & Phí' },
          ].map((node, i) => (
            <React.Fragment key={node.top}>
              <div className="flex-1 rounded-lg border border-violet-200/90 bg-white px-2 py-2 text-center dark:border-violet-500/30 dark:bg-slate-950/80">
                <span className="block font-mono-code text-[11px] font-bold text-slate-900 dark:text-white">
                  {node.top}
                </span>
                <span className="text-slate-500 dark:text-slate-400">{node.sub}</span>
              </div>
              {i < 2 && <ArrowRight className="h-3 w-3 shrink-0 text-violet-500" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'sap-gate') {
    return (
      <div className="rounded-xl border border-sky-200/80 bg-gradient-to-br from-sky-50/80 via-white to-slate-50 p-3.5 dark:border-sky-500/25 dark:from-sky-950/30 dark:via-slate-900 dark:to-slate-900">
        <div className="flex items-center justify-between text-[11px] font-bold text-sky-700 dark:text-sky-400">
          <span className="font-mono-code inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>SAP DEV Client 302 · Quality Gate</span>
          </span>
          <span className="font-mono-code">ABAP</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-1 text-[10px] font-semibold">
          <div className="flex-1 rounded-lg border border-slate-200 bg-white px-2 py-2 text-center dark:border-slate-700 dark:bg-slate-950/80">
            <span className="block font-mono-code text-[11px] font-bold text-slate-900 dark:text-white">
              TR Lifecycle
            </span>
            <span className="text-slate-500 dark:text-slate-400">5 Actors</span>
          </div>
          <ArrowRight className="h-3 w-3 shrink-0 text-sky-500" />
          <div className="flex-1 rounded-lg border border-sky-300 bg-sky-600 px-2 py-2 text-center text-white">
            <span className="block font-mono-code text-[11px] font-bold">ATC / SCI</span>
            <span className="text-sky-100">Naming Rule</span>
          </div>
          <ArrowRight className="h-3 w-3 shrink-0 text-sky-500" />
          <div className="flex-1 rounded-lg border border-slate-200 bg-white px-2 py-2 text-center dark:border-slate-700 dark:bg-slate-950/80">
            <span className="block font-mono-code text-[11px] font-bold text-slate-900 dark:text-white">
              Alerts &amp; AI
            </span>
            <span className="text-slate-500 dark:text-slate-400">SendGrid/GPT</span>
          </div>
        </div>
      </div>
    );
  }

  // evn-sync
  return (
    <div className="rounded-xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/80 via-white to-slate-50 p-3.5 dark:border-indigo-500/25 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900">
      <div className="flex items-center justify-between text-[11px] font-bold text-indigo-700 dark:text-indigo-400">
        <span className="font-mono-code inline-flex items-center gap-1.5">
          <GitBranch className="h-3.5 w-3.5" />
          <span>Dynamic Integration Engine</span>
        </span>
        <span className="font-mono-code">5 EVN Docs</span>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-1.5 text-[10px] font-semibold">
        <div className="flex-1 rounded-lg border border-slate-200 bg-white p-2 text-center dark:border-slate-700 dark:bg-slate-950/80">
          <Database className="mx-auto mb-0.5 h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>ServiceDesk Plus</span>
        </div>
        <div className="flex flex-col items-center text-indigo-600 dark:text-indigo-400">
          <Cpu className="h-3.5 w-3.5" />
          <span className="font-mono-code text-[9px]">Auto Sync</span>
        </div>
        <div className="flex-1 rounded-lg border border-slate-200 bg-white p-2 text-center dark:border-slate-700 dark:bg-slate-950/80">
          <CheckCircle2 className="mx-auto mb-0.5 h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Azure DevOps</span>
        </div>
      </div>
    </div>
  );
}
