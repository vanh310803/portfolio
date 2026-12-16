'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import { PERSONAL_INFO, UI_COPY, pickText } from '@/data/portfolio-data';

const NAV_ITEMS = [
  { id: 'capabilities', label: UI_COPY.nav.about },
  { id: 'projects', label: UI_COPY.nav.projects },
  { id: 'skills', label: UI_COPY.nav.skills },
  { id: 'consulting', label: UI_COPY.nav.consulting },
  { id: 'contact', label: UI_COPY.nav.contact },
];

export function Navbar() {
  const { lang, setLang, theme, toggleTheme } = usePortfolio();
  const [activeSection, setActiveSection] = useState<string>('capabilities');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 600) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-panel border-b border-slate-200/80 shadow-sm shadow-slate-900/5 dark:border-slate-800/80 dark:shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-xl focus:outline-none"
        >
          <motion.span
            whileHover={{ rotate: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-extrabold tracking-tight text-white shadow-sm dark:bg-blue-600"
          >
            VA
          </motion.span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              {pickText(PERSONAL_INFO.fullName, lang)}
            </span>
            <span className="font-mono-code block text-[11px] font-medium text-blue-600 dark:text-blue-400">
              Business Analyst · ERP &amp; Gov
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/80 p-1 backdrop-blur-md md:flex dark:border-slate-800 dark:bg-slate-900/80">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-slate-100 shadow-xs dark:bg-slate-800"
                  />
                )}
                <span className="relative z-10">{pickText(item.label, lang)}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions: Language + Theme + CV */}
        <div className="flex items-center gap-2">
          {/* Bilingual Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-slate-200 bg-white/90 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-900/90"
          >
            {(['vi', 'en'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`relative cursor-pointer rounded-full px-2.5 py-1 uppercase transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:text-amber-300"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 60, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -60, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4 text-amber-400" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* CV Button */}
          <Link
            href="/cv"
            className="hidden items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-600 active:scale-95 sm:inline-flex dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{pickText(UI_COPY.nav.viewCv, lang)}</span>
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="glass-panel overflow-hidden border-t border-slate-200/80 md:hidden dark:border-slate-800/80"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800/80"
                >
                  {pickText(item.label, lang)}
                </a>
              ))}
              <Link
                href="/cv"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <FileText className="h-4 w-4" />
                <span>{pickText(UI_COPY.nav.viewCv, lang)}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
