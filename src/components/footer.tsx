'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import { PERSONAL_INFO, pickText } from '@/data/portfolio-data';

export function Footer() {
  const { lang } = usePortfolio();

  return (
    <footer className="no-print border-t border-slate-200/80 bg-white/80 py-8 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {pickText(PERSONAL_INFO.fullName, lang)} ·{' '}
            <span className="font-medium text-slate-500 dark:text-slate-400">
              {pickText(PERSONAL_INFO.title, lang)}
            </span>
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            © 2026 Hoàng Việt Anh.{' '}
            {lang === 'vi'
              ? 'Xây dựng với Next.js, Tailwind CSS & Framer Motion.'
              : 'Built with Next.js, Tailwind CSS & Framer Motion.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/cv"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300"
          >
            {lang === 'vi' ? 'Trang CV In PDF' : 'Printable CV'}
          </Link>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:text-blue-600 dark:border-slate-700 dark:text-slate-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:text-blue-600 dark:border-slate-700 dark:text-slate-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:text-blue-600 dark:border-slate-700 dark:text-slate-300"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
