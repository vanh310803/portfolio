'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Copy,
  Layers,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  Send,
} from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import {
  CONSULTING_SERVICES,
  PERSONAL_INFO,
  UI_COPY,
  pickText,
} from '@/data/portfolio-data';
import { SpotlightCard } from './spotlight-card';

const SERVICE_ICON_MAP = {
  rocket: Rocket,
  layers: Layers,
  compass: Compass,
};

type ContactIntent = 'hiring' | 'web' | 'advisory';

export function ConsultingAndContact() {
  const { lang, showToast } = usePortfolio();
  const [intent, setIntent] = useState<ContactIntent>('hiring');
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [customNote, setCustomNote] = useState('');

  const intents: { key: ContactIntent; label: { vi: string; en: string } }[] = [
    {
      key: 'hiring',
      label: { vi: 'Tuyển dụng / Cơ hội BA', en: 'BA Hiring / Role' },
    },
    {
      key: 'web',
      label: { vi: 'Tư vấn & Làm Website', en: 'Web & Ops Consulting' },
    },
    {
      key: 'advisory',
      label: { vi: 'Hợp tác chuyên môn', en: 'Partnership / Other' },
    },
  ];

  const composedMessage = useMemo(() => {
    const intentLabels: Record<ContactIntent, { vi: string; en: string }> = {
      hiring: {
        vi: 'Trao đổi cơ hội nghề nghiệp Business Analyst / ERP',
        en: 'Business Analyst / ERP Career Opportunity',
      },
      web: {
        vi: 'Tư vấn giải pháp & Xây dựng Website / Vận hành doanh nghiệp',
        en: 'Web & Business Operations Solution Consulting',
      },
      advisory: {
        vi: 'Kết nối hợp tác chuyên môn & dự án',
        en: 'Professional Collaboration & Advisory',
      },
    };

    const namePart = senderName.trim() || (lang === 'vi' ? '[Tên của bạn]' : '[Your Name]');
    const contactPart =
      senderContact.trim() || (lang === 'vi' ? '[Email/SĐT liên hệ]' : '[Your Email/Phone]');
    const notePart =
      customNote.trim() ||
      (lang === 'vi'
        ? 'Xin chào Việt Anh, tôi đã xem Portfolio của bạn và muốn trao đổi thêm.'
        : 'Hi Viet Anh, I reviewed your portfolio and would love to connect.');

    if (lang === 'vi') {
      return `Chủ đề: ${intentLabels[intent].vi}\nNgười gửi: ${namePart} (${contactPart})\nNội dung: ${notePart}`;
    }
    return `Subject: ${intentLabels[intent].en}\nFrom: ${namePart} (${contactPart})\nMessage: ${notePart}`;
  }, [intent, senderName, senderContact, customNote, lang]);

  const mailtoHref = useMemo(() => {
    const subject =
      intent === 'hiring'
        ? `[Portfolio] ${lang === 'vi' ? 'Cơ hội Business Analyst' : 'BA Opportunity'} - ${senderName || 'Inquiry'}`
        : intent === 'web'
          ? `[Portfolio] ${lang === 'vi' ? 'Tư vấn giải pháp Web' : 'Web Solution Consulting'} - ${senderName || 'Inquiry'}`
          : `[Portfolio] ${lang === 'vi' ? 'Hợp tác chuyên môn' : 'Collaboration'} - ${senderName || 'Inquiry'}`;
    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composedMessage)}`;
  }, [intent, senderName, composedMessage, lang]);

  const handleCopyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(
        lang === 'vi' ? `Đã sao chép ${label}` : `Copied ${label}`,
      );
    } catch {
      showToast(text);
    }
  };

  const handleZaloConnect = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      showToast(
        lang === 'vi'
          ? 'Đã sao chép lời nhắn! Đang mở Zalo 0329919089...'
          : 'Brief copied! Opening Zalo 0329919089...',
      );
    } catch {
      // ignore
    }
    window.open(PERSONAL_INFO.zaloUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Consulting Corner */}
      <section
        id="consulting"
        className="relative border-y border-slate-200/70 bg-slate-100/50 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/40"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {pickText(UI_COPY.consultingSection.eyebrow, lang)}
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {pickText(UI_COPY.consultingSection.title, lang)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {pickText(UI_COPY.consultingSection.subtitle, lang)}
            </p>
          </motion.div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CONSULTING_SERVICES.map((svc, idx) => {
              const Icon = SERVICE_ICON_MAP[svc.icon];
              return (
                <SpotlightCard key={svc.id} delay={idx * 0.08} className="flex flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono-code rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                    {pickText(svc.title, lang)}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {pickText(svc.audience, lang)}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {pickText(svc.description, lang)}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {svc.deliverables.map((d) => (
                      <li
                        key={d.vi}
                        className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{pickText(d, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5"
            >
              <span className="font-mono-code text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                {pickText(UI_COPY.contactSection.eyebrow, lang)}
              </span>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {pickText(UI_COPY.contactSection.title, lang)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {pickText(UI_COPY.contactSection.subtitle, lang)}
              </p>

              <div className="mt-7 space-y-3">
                <button
                  type="button"
                  onClick={() => handleCopyText(PERSONAL_INFO.phone, '0329919089')}
                  className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {lang === 'vi' ? 'Điện thoại / Zalo' : 'Phone / Zalo'}
                      </p>
                      <p className="font-mono-code text-sm font-bold text-slate-900 dark:text-white">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </div>
                  <Copy className="h-4 w-4 text-slate-400" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyText(PERSONAL_INFO.email, PERSONAL_INFO.email)}
                  className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <p className="font-mono-code text-sm font-bold text-slate-900 dark:text-white">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </div>
                  <Copy className="h-4 w-4 text-slate-400" />
                </button>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#0A66C2] dark:bg-sky-500/15 dark:text-sky-400">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        LinkedIn
                      </p>
                      <p className="font-mono-code text-sm font-bold text-slate-900 dark:text-white">
                        linkedin.com/in/vietanh03
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">↗</span>
                </a>
              </div>
            </motion.div>

            {/* Right Interactive Brief Composer */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/95">
                <p className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {lang === 'vi' ? '1. Chọn nhu cầu trao đổi' : '1. Select your intent'}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {intents.map((item) => {
                    const active = intent === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setIntent(item.key)}
                        className={`relative cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                          active
                            ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {pickText(item.label, lang)}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'vi' ? 'Họ tên / Công ty' : 'Your Name / Company'}
                    </label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={lang === 'vi' ? 'VD: Anh Minh - Công ty ABC' : 'e.g. Alex - ABC Corp'}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'vi' ? 'Email hoặc SĐT/Zalo phản hồi' : 'Reply Email or Phone'}
                    </label>
                    <input
                      type="text"
                      value={senderContact}
                      onChange={(e) => setSenderContact(e.target.value)}
                      placeholder="name@company.com / 09xx..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-blue-400"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {lang === 'vi'
                      ? '2. Nội dung ngắn gọn (vị trí BA hoặc bài toán bạn cần tư vấn)'
                      : '2. Brief details (BA role or solution requirements)'}
                  </label>
                  <textarea
                    rows={3}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder={
                      lang === 'vi'
                        ? 'VD: Trao đổi vị trí BA khối Enterprise/ERP hoặc tư vấn làm web vận hành bán hàng...'
                        : 'e.g. Discussing Senior BA opportunity or consulting on a B2B web platform...'
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-blue-400"
                  />
                </div>

                {/* Live Brief Preview */}
                <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                      {lang === 'vi' ? 'Bản nháp tin nhắn tự động' : 'Live Message Preview'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyText(composedMessage, lang === 'vi' ? 'nội dung tin nhắn' : 'message')}
                      className="font-mono-code inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{lang === 'vi' ? 'Sao chép' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="mt-1.5 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {composedMessage}
                  </pre>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-wrap gap-3">
                  <motion.a
                    href={mailtoHref}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <Send className="h-4 w-4" />
                    <span>{lang === 'vi' ? 'Gửi qua Email' : 'Send via Email'}</span>
                  </motion.a>

                  <motion.button
                    type="button"
                    onClick={handleZaloConnect}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/60"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{lang === 'vi' ? 'Copy & Nhắn Zalo' : 'Copy & Open Zalo'}</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
