'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export type Language = 'vi' | 'en';
export type ThemeMode = 'light' | 'dark';
export type AudienceRole = 'all' | 'gov' | 'erp' | 'sap';

const VALID_ROLES: AudienceRole[] = ['all', 'gov', 'erp', 'sap'];

interface PortfolioContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  role: AudienceRole;
  setRole: (role: AudienceRole) => void;
  showToast: (message: string) => void;
  mounted: boolean;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const LANG_STORAGE_KEY = 'hva-lang';
const THEME_STORAGE_KEY = 'hva-theme';

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('vi');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [role, setRoleState] = useState<AudienceRole>('all');
  const [mounted, setMounted] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
    try {
      const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (savedLang === 'vi' || savedLang === 'en') {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      } else {
        document.documentElement.lang = 'vi';
      }

      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'dark') {
        setThemeState('dark');
        document.documentElement.classList.add('dark');
      } else {
        setThemeState('light');
        document.documentElement.classList.remove('dark');
      }

      const params = new URLSearchParams(window.location.search);
      const urlRole = params.get('role') as AudienceRole | null;
      if (urlRole && VALID_ROLES.includes(urlRole)) {
        setRoleState(urlRole);
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      document.documentElement.lang = nextLang;
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Language = prev === 'vi' ? 'en' : 'vi';
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
        document.documentElement.lang = next;
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
        if (next === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const setRole = useCallback((nextRole: AudienceRole) => {
    setRoleState(nextRole);
    try {
      const url = new URL(window.location.href);
      if (nextRole === 'all') {
        url.searchParams.delete('role');
      } else {
        url.searchParams.set('role', nextRole);
      }
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.replaceState(null, '', nextUrl);
    } catch {
      // Ignore URL update errors
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      theme,
      toggleTheme,
      role,
      setRole,
      showToast,
      mounted,
    }),
    [lang, setLang, toggleLang, theme, toggleTheme, role, setRole, showToast, mounted],
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            role="status"
            aria-live="polite"
            className="no-print fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/95 px-4 py-3 text-sm font-medium text-slate-900 shadow-lg shadow-slate-900/10 backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-900/95 dark:text-slate-100 dark:shadow-black/40"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
