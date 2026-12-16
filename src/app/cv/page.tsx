'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Moon, Printer, Sun } from 'lucide-react';
import { usePortfolio } from '@/context/portfolio-context';
import { PERSONAL_INFO, pickText } from '@/data/portfolio-data';

export default function PrintableCvPage() {
  const { lang, setLang, theme, toggleTheme } = usePortfolio();
  const [showGpa, setShowGpa] = useState(false);

  const isVi = lang === 'vi';

  return (
    <div className="min-h-screen bg-slate-100 py-6 sm:py-10 dark:bg-slate-950">
      {/* Top Action Toolbar (Hidden when printing) */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{isVi ? 'Quay lại Portfolio' : 'Back to Portfolio'}</span>
        </Link>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setLang('vi')}
              className={`cursor-pointer rounded-lg px-3 py-1 ${
                isVi
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Tiếng Việt
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`cursor-pointer rounded-lg px-3 py-1 ${
                !isVi
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              English
            </button>
          </div>

          <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 select-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <input
              type="checkbox"
              checked={showGpa}
              onChange={(e) => setShowGpa(e.target.checked)}
              className="accent-blue-600"
            />
            <span>{isVi ? 'Hiện GPA' : 'Show GPA'}</span>
          </label>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-400" />}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-600 dark:bg-blue-600"
          >
            <Printer className="h-4 w-4" />
            <span>{isVi ? 'In / Lưu PDF' : 'Print / Save PDF'}</span>
          </button>
        </div>
      </div>

      {/* A4 Sheet */}
      <article className="print-sheet mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-7 text-slate-900 shadow-lg sm:p-11">
        {/* Header */}
        <header className="border-b-2 border-slate-900 pb-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                {pickText(PERSONAL_INFO.fullName, lang).toUpperCase()}
              </h1>
              <p className="mt-1 text-sm font-bold tracking-wide text-blue-700">
                {isVi
                  ? 'BUSINESS ANALYST · SAP ERP & GIẢI PHÁP CHUYỂN ĐỔI SỐ'
                  : 'BUSINESS ANALYST · SAP ERP & DIGITAL SOLUTION CONSULTANT'}
              </p>
            </div>
            <div className="space-y-0.5 text-xs text-slate-700 sm:text-right">
              <p>
                <strong>{isVi ? 'SĐT / Zalo:' : 'Phone / Zalo:'}</strong> {PERSONAL_INFO.phone}
              </p>
              <p>
                <strong>Email:</strong> {PERSONAL_INFO.email}
              </p>
              <p>
                <strong>LinkedIn:</strong> linkedin.com/in/vietanh03 ·{' '}
                <strong>GitHub:</strong> github.com/vanh310803
              </p>
            </div>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold tracking-widest text-slate-900 uppercase">
            {isVi ? 'TÓM TẮT HỒ SƠ' : 'EXECUTIVE SUMMARY'}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
            {isVi
              ? 'Business Analyst có nền tảng Công nghệ Thông tin – chuyên ngành SAP ERP (ĐH FPT), thực chiến tại FPT Software (S/4HANA, ABAP, FS/TS) và khối Chính phủ/Doanh nghiệp tại FINT JSC. Có kinh nghiệm trực tiếp tháo gỡ 228–312 biểu mẫu phức tạp, viết URD/SRS/BRD, hiệu chỉnh API biểu mẫu động, Unit Test luồng và tự làm chủ xây dựng sản phẩm từ 0→1 (CURA AI được ĐH FPT đầu tư 50 triệu VNĐ; Anytime Authentic Full-stack Next.js + Gemini AI).'
              : 'Tech-savvy Business Analyst trained in Software Engineering – SAP ERP (FPT University), with hands-on internship at FPT Software (S/4HANA, ABAP, FS/TS) and enterprise/public-sector delivery at FINT JSC. Proven track record restructuring 228–312 dynamic forms, authoring URD/SRS/BRD specs, aligning form APIs, executing flow unit tests, and building 0-to-1 products (CURA AI funded 50M VND by FPTU; Anytime Authentic built A–Z with Next.js + Gemini AI).'}
          </p>
        </section>

        {/* Skills */}
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold tracking-widest text-slate-900 uppercase">
            {isVi ? 'KỸ NĂNG CHUYÊN MÔN' : 'CORE COMPETENCIES'}
          </h2>
          <div className="mt-2 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
            <p>
              <strong>{isVi ? 'Phân tích & Tài liệu:' : 'Analysis & Specs:'}</strong> URD, BRD, SRS, FS/TS, GAP, AS-IS/TO-BE, User Story, Use Case, Business Rules
            </p>
            <p>
              <strong>{isVi ? 'Mô hình & Thiết kế:' : 'Modeling & Design:'}</strong> BPMN 2.0, State Diagram, Draw.io, Figma, Mermaid, HTML Prototype
            </p>
            <p>
              <strong>{isVi ? 'Domain & ERP:' : 'Domain & ERP:'}</strong> E-Government, SAP S/4HANA (MM, SD, FI/CO, PP, ABAP), Odoo ERP, E-Commerce & B2B
            </p>
            <p>
              <strong>{isVi ? 'Kỹ thuật & Công cụ:' : 'Tech & Tools:'}</strong> Java, Web (Next.js/TypeScript), Flutter + GPT API, SQL Server/PostgreSQL, JSON/REST API, Azure DevOps, Git
            </p>
          </div>
        </section>

        {/* Work Experience */}
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold tracking-widest text-slate-900 uppercase">
            {isVi ? 'KINH NGHIỆM LÀM VIỆC & DỰ ÁN TIÊU BIỂU' : 'PROFESSIONAL EXPERIENCE & KEY PROJECTS'}
          </h2>

          <div className="mt-3 space-y-4">
            {/* FINT */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between">
                <h3 className="text-sm font-bold text-slate-950">
                  {isVi ? 'Công ty Cổ phần FINT — Business Analyst (Khối Chính phủ & Doanh nghiệp)' : 'FINT JSC — Business Analyst (Gov & Enterprise)'}
                </h3>
                <span className="text-xs font-semibold text-slate-600">12/2025 – {isVi ? 'Hiện tại' : 'Present'}</span>
              </div>

              <div className="mt-2 space-y-2.5 text-xs text-slate-700">
                <div className="print-break-inside-avoid">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{isVi ? '• Phần mềm Hỗ trợ Quản lý Địa bàn — UBND Phường Thanh Liệt' : '• Municipal Governance Platform — Thanh Liet Ward People’s Committee'}</span>
                    <span>12/2026 – {isVi ? 'Hiện tại' : 'Present'}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    <li>{isVi ? 'Tiếp nhận bàn giao từ Senior BA, gỡ rối và chuẩn hóa kho 228 biểu mẫu khảo sát phân mảnh của 5 phòng chuyên môn.' : 'Took over from Senior BA; reorganized 228 scattered survey forms across 5 municipal departments.'}</li>
                    <li>{isVi ? 'Cùng team tái thiết kế luồng giao diện chuẩn hóa và trực tiếp đi Demo giải pháp với UBND Phường Thanh Liệt.' : 'Redesigned UI flows with the team and led live demos for Thanh Liet Ward officials.'}</li>
                    <li>{isVi ? 'Hoàn thiện bộ Tài liệu Thiết kế, 24 URD v0.2 (210 UC / 1.072 giao dịch), SRS; chuẩn bị Unit Test & Function Test E2E.' : 'Authored Design Docs, 24 URDs v0.2 (210 UCs / 1,072 transactions), and SRS; preparing Unit & E2E Functional Tests.'}</li>
                  </ul>
                </div>

                <div className="print-break-inside-avoid">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{isVi ? '• Hệ thống Dịch vụ công & Cấp phép — Cục Tần số Vô tuyến điện' : '• Public Service Portal & Spectrum Licensing — Radio Frequency Authority'}</span>
                    <span>02/2026 – 12/2026</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    <li>{isVi ? 'Cấu hình, sửa 312 biểu mẫu động (JSON Schema, validation) và hiệu chỉnh API biểu mẫu động liên thông Cổng DVC ↔ Cấp phép.' : 'Configured & patched 312 dynamic eForms and tuned dynamic form APIs syncing DVC Portal with Licensing.'}</li>
                    <li>{isVi ? 'Đặc tả Mapping Bản khai (1a–1m, NĐ88) → Tính toán/Ấn định tần số → 16 Mẫu Giấy phép (NQ66.18) và cụm Thông báo phí (Cấp quyền, Băng tần, Vệ tinh, Tiền chậm nộp).' : 'Specified Declaration → Frequency Engine → 16 Licenses mapping and Fee Notices (Rights, Band, Satellite, Late Penalty).'}</li>
                    <li>{isVi ? 'Thiết kế luồng Sở phát hành ngoài nền tảng, Văn thư nộp hồ sơ, đề xuất giải pháp cho khách hàng và thực hiện Unit Test luồng hệ thống.' : 'Designed Off-Platform Issuance & Clerical Intake flows, proposed client solutions, and executed flow Unit Tests.'}</li>
                  </ul>
                </div>

                <div className="print-break-inside-avoid">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{isVi ? '• Hệ thống Tích hợp EVNICT (ServiceDesk Plus ↔ Azure DevOps)' : '• EVNICT Integration Platform (ServiceDesk Plus ↔ Azure DevOps)'}</span>
                    <span>05/2026 – 09/2026</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    <li>{isVi ? 'Phân tích As-Is/To-Be tự động hóa đồng bộ dữ liệu, phối hợp kiểm thử Dev và trực tiếp bàn giao đủ 5 tài liệu chuẩn cho EVN.' : 'Defined To-Be automated sync flows, verified logic with Dev, and delivered all 5 official EVN handoff docs.'}</li>
                  </ul>
                </div>

                <div className="print-break-inside-avoid">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{isVi ? '• Hệ thống Khí tượng Hàng không MESSIR-NEO & Hệ thống ERP Nội bộ (Odoo)' : '• MESSIR-NEO Aviation Meteorology & Internal Odoo ERP (4 Modules)'}</span>
                    <span>12/2025 – 04/2026</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    <li>{isVi ? 'MESSIR-NEO (02–04/2026): Phân tích nghiệp vụ AERO/OBS, kiểm thử & viết HDSD menu MAP và FLIGHT FOLDER.' : 'MESSIR-NEO (Feb–Apr 2026): Analyzed AERO/OBS forecasting modules, tested & wrote MAP/FLIGHT FOLDER manuals.'}</li>
                    <li>{isVi ? 'Odoo ERP (12/2025–02/2026): Thiết kế 4 module Nhân sự, Tuyển dụng, Tài sản, Nghỉ phép (Sitemap, RBAC, Thiết kế chi tiết).' : 'Odoo ERP (Dec 2025–Feb 2026): Designed 4 modules (HR, Recruitment, Assets, Leave) deployed into internal use.'}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* FPT Software */}
            <div className="print-break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between">
                <h3 className="text-sm font-bold text-slate-950">
                  {isVi ? 'FPT Software — Thực tập sinh Business Analyst / SAP ERP (Trọng tâm ABAP)' : 'FPT Software — Business Analyst / SAP ERP Intern (ABAP Focus)'}
                </h3>
                <span className="text-xs font-semibold text-slate-600">08/2024 – 01/2025</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-slate-700">
                <li>{isVi ? 'Tiếp cận các module MM, SD, FI/CO, PP trên SAP S/4HANA & SAPGUI; trọng tâm ABAP: tạo Master Data, thao tác mua bán/kho và viết FS/TS.' : 'Trained on MM, SD, FI/CO, PP in S/4HANA & SAPGUI with ABAP focus: Master Data, logistics ops, and FS/TS specs.'}</li>
                <li>{isVi ? 'Dự án Transport Checking System (09/2024 – 12/2024): Mô hình hóa workflow 5 vai trò, viết trọn bộ BRD, SRS, FS, TS và hoàn thiện trên SAP DEV Client 302 tích hợp ATC/SCI, Naming rules, SendGrid & ChatGPT.' : 'Transport Checking System (Sep–Dec 2024): Modeled 5-role workflows, authored BRD/SRS/FS/TS, and delivered on SAP DEV Client 302 with ATC/SCI, SendGrid & ChatGPT.'}</li>
              </ul>
            </div>

            {/* Student Project & Self-Owned Consulting */}
            <div className="print-break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between">
                <h3 className="text-sm font-bold text-slate-950">
                  {isVi ? 'Dự án Sản phẩm & Tư vấn Xây dựng Web Độc lập' : 'Product Projects & Independent Web Consulting'}
                </h3>
                <span className="text-xs font-semibold text-slate-600">2024 – 2026</span>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-700">
                <li>
                  <strong>CURA — {isVi ? 'App AI Quét Chỉ số GI Thực phẩm (Đầu tư 50.000.000 VNĐ từ ĐH FPT):' : 'AI Food GI Scanner (50M VND Funded by FPTU):'}</strong>{' '}
                  {isVi ? 'BA & Mobile Dev; phân tích luồng người dùng, thiết kế Figma và lập trình bằng Flutter tích hợp OpenAI GPT API nhận diện món ăn & tra cứu chỉ số GI.' : 'BA & Mobile Dev; user flow analysis, Figma UI, and Flutter + OpenAI GPT API development for food recognition & GI lookup.'}
                </li>
                <li>
                  <strong>Anytime Authentic ({isVi ? 'Làm chủ A–Z' : 'Full A–Z Build'} — anytime-authentic.vercel.app):</strong>{' '}
                  {isVi ? 'Viết PRD, ERD 2 tầng và lập trình Full-stack (Next.js 15, Supabase, Gemini Smart Paste AI <60s, tách nền WASM $0, 3D Studio).' : 'PRD, 2-tier ERD, and Full-stack build (Next.js 15, Supabase, Gemini Smart Paste AI <60s, $0 WASM cutout, 3D Studio).'}
                  <a href="https://anytime-authentic.vercel.app" target="_blank" rel="noopener noreferrer" className="no-print ml-1 inline-flex items-center text-blue-600 hover:underline">
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <strong>{isVi ? 'Giải pháp Web Vận hành & Thu chi Inox B2B (Đề xuất giải pháp):' : 'Stainless Steel B2B Operations & Cashflow Web (Solution Proposal):'}</strong>{' '}
                  {isVi ? 'Khảo sát chuỗi Cung ứng → Gia công → Đại lý, đề xuất hệ thống thu chi “Zero-Jargon” đơn giản hóa tối đa cho chủ hộ kinh doanh.' : 'Mapped Supply → Fabrication → Dealer flows and proposed a Zero-Jargon cashbook/ops architecture for non-tech owners.'}
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mt-5 print-break-inside-avoid">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-extrabold tracking-widest text-slate-900 uppercase">
            {isVi ? 'HỌC VẤN' : 'EDUCATION'}
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between text-xs text-slate-700">
            <div>
              <p className="text-sm font-bold text-slate-950">{pickText(PERSONAL_INFO.education.school, lang)}</p>
              <p>
                {pickText(PERSONAL_INFO.education.major, lang)} ·{' '}
                <strong>
                  {isVi ? 'Dự án CURA được ĐH FPT đầu tư 50.000.000 VNĐ' : 'CURA Project Funded 50M VND by FPTU'}
                </strong>
                {showGpa && (
                  <span className="text-slate-600"> · GPA: {PERSONAL_INFO.education.gpa}</span>
                )}
              </p>
            </div>
            <span className="font-semibold text-slate-600">{PERSONAL_INFO.education.period}</span>
          </div>
        </section>
      </article>
    </div>
  );
}
