import type { AudienceRole, Language } from '@/context/portfolio-context';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface RoleMetric {
  value: string;
  label: LocalizedText;
}

export interface RoleProfile {
  key: AudienceRole;
  tabLabel: LocalizedText;
  audienceTag: LocalizedText;
  portraitSubtitle: LocalizedText;
  headlinePrefix: LocalizedText;
  headlineAccent: LocalizedText;
  description: LocalizedText;
  metrics: RoleMetric[];
  showConsulting: boolean;
}

export type ProjectCategory = 'gov' | 'sap' | 'product' | 'consulting';

export type ProjectVisualKind =
  | 'gov-architecture'
  | 'eform-pipeline'
  | 'watch-luxury'
  | 'cura-phone'
  | 'sap-gate'
  | 'inox-erp'
  | 'evn-sync';

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface BAProcessStep {
  phase: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
  artifact: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  category: ProjectCategory;
  roles: AudienceRole[];
  visualKind: ProjectVisualKind;
  featured: boolean;
  title: LocalizedText;
  subtitle: LocalizedText;
  organization: LocalizedText;
  timeframe: LocalizedText;
  role: LocalizedText;
  badge: LocalizedText;
  badgeTone: 'blue' | 'emerald' | 'amber' | 'violet' | 'slate';
  liveUrl?: string;
  keyHighlight: LocalizedText;
  shortSummary: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  approach: LocalizedText[];
  deliverables: LocalizedText[];
  outcomes: LocalizedText[];
  metrics: ProjectMetric[];
  tools: string[];
  baProcessSteps: BAProcessStep[];
}

export interface ValuePillar {
  id: string;
  roles: AudienceRole[];
  icon: 'workflow' | 'landmark' | 'code';
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
}

export interface SkillGroup {
  id: string;
  roles: AudienceRole[];
  icon: 'layers' | 'database' | 'terminal' | 'sparkles';
  title: LocalizedText;
  subtitle: LocalizedText;
  items: {
    name: string;
    detail: LocalizedText;
  }[];
}

export interface AdditionalExperience {
  id: string;
  roles: AudienceRole[];
  title: LocalizedText;
  organization: string;
  timeframe: string;
  summary: LocalizedText;
  bullets: LocalizedText[];
  tools: string[];
}

export interface TimelineItem {
  id: string;
  roles: AudienceRole[];
  period: LocalizedText;
  role: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  type: 'work' | 'internship' | 'startup' | 'education';
  highlight?: LocalizedText;
  collapsedFootnote?: LocalizedText;
  points: LocalizedText[];
}

export interface ConsultingService {
  id: string;
  icon: 'compass' | 'layers' | 'rocket';
  title: LocalizedText;
  audience: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
}

export const PERSONAL_INFO = {
  fullName: { vi: 'Hoàng Việt Anh', en: 'Hoang Viet Anh' },
  shortBrand: 'HVA.',
  title: {
    vi: 'Business Analyst & Tư vấn Giải pháp Số',
    en: 'Business Analyst & Digital Solution Consultant',
  },
  phone: '0329919089',
  zaloUrl: 'https://zalo.me/0329919089',
  email: 'vanh311203@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/vietanh03/',
  githubUrl: 'https://github.com/vanh310803',
  location: { vi: 'Hà Nội, Việt Nam', en: 'Hanoi, Vietnam' },
  portraitSrc: '/images/hoang-viet-anh.jpg',
  education: {
    school: { vi: 'Đại học FPT Hà Nội (K17)', en: 'FPT University Hanoi (K17)' },
    major: {
      vi: 'Công nghệ Thông tin — Chuyên ngành hẹp: Kỹ thuật phần mềm - SAP',
      en: 'Information Technology — Specialization: Software Engineering - SAP',
    },
    period: '10/2021 – 10/2025',
    gpa: '3.20 / 4.0',
  },
};

export const ROLE_PROFILES: Record<AudienceRole, RoleProfile> = {
  all: {
    key: 'all',
    tabLabel: { vi: 'Toàn diện · Khách thuê Web', en: 'Full Profile · Web Clients' },
    audienceTag: {
      vi: 'Hồ sơ Năng lực Toàn diện & Tư vấn Giải pháp Số',
      en: 'Full Capabilities · Business Analysis & Web Consulting',
    },
    portraitSubtitle: {
      vi: 'Business Analyst · Tư vấn & Xây dựng Giải pháp Số',
      en: 'Business Analyst · Digital Solution Consultant',
    },
    headlinePrefix: {
      vi: 'Chuyển hóa nghiệp vụ phức tạp thành',
      en: 'Turning complex business workflows into',
    },
    headlineAccent: {
      vi: 'giải pháp số chuẩn mực & chạy thực tế',
      en: 'structured, production-ready digital solutions',
    },
    description: {
      vi: 'Business Analyst có nền tảng SAP ERP (FPT Software) và kỹ thuật phần mềm (Java/Web/Flutter). Trực tiếp phân tích, thiết kế hệ thống và triển khai trọn gói từ nền tảng Chính phủ quy mô lớn đến Website thương hiệu, AI và giải pháp vận hành B2B.',
      en: 'Tech-savvy Business Analyst grounded in SAP ERP (FPT Software) and software engineering (Java/Web/Flutter). Delivering end-to-end analysis and production builds across large-scale Gov platforms, commercial web storefronts, AI apps, and B2B operations.',
    },
    metrics: [
      { value: '312+', label: { vi: 'Biểu mẫu động & API liên thông DVC', en: 'Dynamic eForms & DVC API Contracts' } },
      { value: '24 URD', label: { vi: '210 UC hệ thống quản lý địa bàn', en: '210 UCs in Municipal Gov Platform' } },
      { value: '50M VNĐ', label: { vi: 'Đầu tư ĐH FPT cho App AI CURA', en: 'FPTU Funding for CURA AI App' } },
      { value: 'A → Z', label: { vi: 'Tự chủ thiết kế & lập trình Web Live', en: 'Full-Cycle Web & AI Product Delivery' } },
    ],
    showConsulting: true,
  },
  gov: {
    key: 'gov',
    tabLabel: { vi: 'BA Khối Chính phủ (Gov)', en: 'Gov-Domain BA' },
    audienceTag: {
      vi: 'Hồ sơ Ứng tuyển · Business Analyst Domain Chính phủ',
      en: 'Recruiter View · Public Sector & E-Government BA',
    },
    portraitSubtitle: {
      vi: 'Business Analyst · Khối Chính phủ & Dịch vụ công',
      en: 'Business Analyst · E-Government & Public Sector',
    },
    headlinePrefix: {
      vi: 'Business Analyst chuyên sâu',
      en: 'Business Analyst specialized in',
    },
    headlineAccent: {
      vi: 'Hệ thống Chính phủ & Dịch vụ công',
      en: 'E-Government & Public Service Systems',
    },
    description: {
      vi: 'Trực tiếp đảm nhiệm đặc tả nghiệp vụ và kiểm thử luồng tại FINT JSC cho UBND Phường Thanh Liệt, Cục Tần số Vô tuyến điện và EVNICT. Mạnh về tháo gỡ kho biểu mẫu quy mô lớn, chuẩn hóa URD/SRS, hiệu chỉnh API biểu mẫu động và trực tiếp Demo chốt giải pháp với khách hàng nhà nước.',
      en: 'Hands-on Government BA at FINT JSC across Thanh Liet Ward, Radio Frequency Authority, and EVNICT. Proven strength in untangling hundreds of fragmented forms, authoring URD/SRS specs, aligning dynamic form APIs, and leading live stakeholder demos.',
    },
    metrics: [
      { value: '312', label: { vi: 'Biểu mẫu động JSON & hiệu chỉnh API', en: 'Dynamic JSON eForms & API Tuning' } },
      { value: '24 URD', label: { vi: '210 Use Cases & 228 biểu mẫu rà soát', en: '210 Use Cases & 228 Forms Audited' } },
      { value: '16+ GP', label: { vi: 'Mapping Bản khai – Tần số – Thông báo phí', en: 'Declaration – Spectrum – Fee Mapping' } },
      { value: '5 Docs', label: { vi: 'Bộ tài liệu thiết kế & tích hợp EVNICT', en: 'Official EVNICT Handoff Documents' } },
    ],
    showConsulting: false,
  },
  erp: {
    key: 'erp',
    tabLabel: { vi: 'BA ERP', en: 'ERP Business Analyst' },
    audienceTag: {
      vi: 'Hồ sơ Ứng tuyển · Business Analyst Hệ thống ERP',
      en: 'Recruiter View · Enterprise & ERP Business Analyst',
    },
    portraitSubtitle: {
      vi: 'Business Analyst · ERP & Tích hợp Doanh nghiệp',
      en: 'Business Analyst · ERP & Enterprise Systems',
    },
    headlinePrefix: {
      vi: 'Business Analyst quy trình',
      en: 'Business Analyst for',
    },
    headlineAccent: {
      vi: 'ERP & Vận hành Doanh nghiệp chuẩn hóa',
      en: 'ERP Workflows & Enterprise Operations',
    },
    description: {
      vi: 'Đào tạo chuyên ngành hẹp Kỹ thuật phần mềm – SAP tại ĐH FPT, thực tập SAP S/4HANA tại FPT Software và trực tiếp thiết kế 4 module ERP nội bộ trên Odoo (Nhân sự, Tuyển dụng, Tài sản, Nghỉ phép) cùng bài toán tích hợp doanh nghiệp & vận hành thu chi B2B.',
      en: 'Trained in Software Engineering – SAP at FPT University and SAP S/4HANA at FPT Software, plus designing 4 internal Odoo ERP modules (HR, Recruitment, Assets, Leave), enterprise system integrations, and B2B cashflow workflows.',
    },
    metrics: [
      { value: 'SAP S/4', label: { vi: 'MM, SD, FI/CO, PP & ABAP FS/TS', en: 'MM, SD, FI/CO, PP & ABAP FS/TS' } },
      { value: '4 Modules', label: { vi: 'Odoo ERP Nội bộ (HR, TS, Nghỉ phép)', en: 'Internal Odoo ERP (HR, Assets, Leave)' } },
      { value: '2-Way', label: { vi: 'Tích hợp động ServiceDesk ↔ DevOps', en: 'Dynamic ServiceDesk ↔ DevOps Sync' } },
      { value: 'B2B Ops', label: { vi: 'Thiết kế luồng Thu Chi & Công nợ', en: 'Supply, Debt & Cashflow Modeling' } },
    ],
    showConsulting: false,
  },
  sap: {
    key: 'sap',
    tabLabel: { vi: 'Chuyên sâu SAP', en: 'SAP Specialist' },
    audienceTag: {
      vi: 'Hồ sơ Ứng tuyển · SAP Business Analyst / Functional & ABAP',
      en: 'Recruiter View · SAP BA / Functional & ABAP Consultant',
    },
    portraitSubtitle: {
      vi: 'SAP Business Analyst · S/4HANA & ABAP FS/TS',
      en: 'SAP Business Analyst · S/4HANA & ABAP FS/TS',
    },
    headlinePrefix: {
      vi: 'Nền tảng chuyên ngành',
      en: 'Trained and experienced in',
    },
    headlineAccent: {
      vi: 'SAP S/4HANA, ABAP & Đặc tả FS/TS',
      en: 'SAP S/4HANA, ABAP & Enterprise FS/TS',
    },
    description: {
      vi: 'Tốt nghiệp chuyên ngành hẹp Kỹ thuật phần mềm – SAP (ĐH FPT) và thực tập SAP ERP tại FPT Software (08/2024 – 01/2025). Thực hành trực tiếp các module MM, SD, FI/CO, PP trên S/4HANA & SAPGUI, viết BRD/SRS/FS/TS chuẩn SAP và hoàn thiện dự án Transport Checking System trên SAP DEV Client 302.',
      en: 'Graduated in Software Engineering – SAP (FPT University) and completed SAP ERP internship at FPT Software (Aug 2024 – Jan 2025). Hands-on with MM, SD, FI/CO, PP on S/4HANA & SAPGUI, authoring BRD/SRS/FS/TS specs and delivering Transport Checking System on SAP DEV Client 302.',
    },
    metrics: [
      { value: 'S/4HANA', label: { vi: 'Master Data, MM/SD/FI-CO & SAPGUI', en: 'Master Data, MM/SD/FI-CO & SAPGUI' } },
      { value: 'ABAP', label: { vi: 'Trọng tâm thực tập & FS/TS tại FSoft', en: 'Core Internship Focus & FS/TS @ FSoft' } },
      { value: 'Client 302', label: { vi: 'Transport Checking & ATC/SCI Gate', en: 'Transport Checking & ATC/SCI Gate' } },
      { value: '4 Docs', label: { vi: 'BRD, SRS, FS & TS chuẩn quy trình SAP', en: 'Enterprise BRD, SRS, FS & TS Specs' } },
    ],
    showConsulting: false,
  },
};

export const UI_COPY = {
  nav: {
    about: { vi: 'Năng lực', en: 'Capabilities' },
    projects: { vi: 'Case Study', en: 'Case Studies' },
    skills: { vi: 'Kỹ năng & Hành trình', en: 'Skills & Journey' },
    consulting: { vi: 'Tư vấn Web', en: 'Consulting' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
    viewCv: { vi: 'Xem CV', en: 'Resume / CV' },
  },
  hero: {
    availability: {
      vi: 'Business Analyst Khối Chính phủ @ FINT • Nền tảng SAP ERP @ FPT Software',
      en: 'Gov-Tech Business Analyst @ FINT • SAP ERP Foundation @ FPT Software',
    },
    headlinePrefix: {
      vi: 'Chuyển hóa nghiệp vụ phức tạp thành',
      en: 'Turning complex business workflows into',
    },
    headlineAccent: {
      vi: 'giải pháp số chuẩn mực & thực chiến',
      en: 'structured, production-ready digital solutions',
    },
    description: {
      vi: 'Business Analyst có nền tảng SAP ERP (FPT Software) và kỹ thuật phần mềm (Java/Web/Flutter). Trực tiếp phân tích, thiết kế kiến trúc tài liệu & vận hành sản phẩm từ các hệ thống Chính phủ hàng trăm biểu mẫu đến ứng dụng AI và website thương mại B2C/B2B.',
      en: 'Tech-savvy Business Analyst grounded in SAP ERP (FPT Software) and software engineering (Java/Web/Flutter). Delivering end-to-end analysis, URD/SRS architecture, and real products across large-scale government platforms, applied AI projects, and B2C/B2B web solutions.',
    },
    primaryCta: { vi: 'Khám phá Case Study', en: 'Explore Case Studies' },
    secondaryCta: { vi: 'Xem Hồ sơ CV', en: 'View Interactive CV' },
    tertiaryCta: { vi: 'Tư vấn giải pháp', en: 'Book Consulting' },
    portraitCards: {
      gov: {
        label: { vi: 'Hiện tại · FINT JSC', en: 'Current · FINT JSC' },
        title: { vi: 'Gov & Enterprise BA', en: 'Gov & Enterprise BA' },
        sub: { vi: '312+ eForms & 210 Use Cases', en: '312+ eForms & 210 Use Cases' },
      },
      sap: {
        label: { vi: 'Nền tảng · FPT Software', en: 'Foundation · FPT Software' },
        title: { vi: 'SAP S/4HANA & ABAP', en: 'SAP S/4HANA & ABAP' },
        sub: { vi: 'MM / SD / FI-CO & Transport Gate', en: 'MM / SD / FI-CO & Transport Gate' },
      },
      cura: {
        label: { vi: 'Dự án ĐH FPT · 50M VNĐ', en: 'FPTU Project · 50M VND' },
        title: { vi: 'Dự án CURA · BA & Dev', en: 'CURA Project · BA & Dev' },
        sub: { vi: 'Flutter + GPT Food GI Scanner', en: 'Flutter + GPT Food GI Scanner' },
      },
    },
  },
  metrics: [
    {
      value: '312+',
      accent: 'violet' as const,
      tag: {
        vi: 'Cục Tần số · DVC Quốc gia',
        en: 'National Licensing Portal',
      },
      label: {
        vi: 'Biểu mẫu động JSON, hiệu chỉnh API & Mapping 16 Giấy phép',
        en: 'Dynamic JSON eForms, API Tuning & 16-License Mapping',
      },
    },
    {
      value: '24 URD · 210 UC',
      accent: 'blue' as const,
      tag: {
        vi: 'UBND Thanh Liệt · Chủ trì',
        en: 'Lead Spec & Gov Demo',
      },
      label: {
        vi: 'Tái cấu trúc 228 biểu mẫu phức tạp & trực tiếp Demo khách hàng',
        en: 'Restructured 228 fragmented forms & led live Gov client demos',
      },
    },
    {
      value: 'SAP S/4HANA',
      accent: 'sky' as const,
      tag: {
        vi: 'FPT Software · ABAP',
        en: 'FPT Software · ABAP',
      },
      label: {
        vi: 'Chuyên ngành hẹp SAP ERP, viết BRD/SRS/FS/TS & DEV Client 302',
        en: 'SAP ERP Specialization, BRD/SRS/FS/TS & DEV Client 302',
      },
    },
    {
      value: '50M VNĐ & Live Web',
      accent: 'emerald' as const,
      tag: {
        vi: 'CURA AI · Anytime Authentic',
        en: 'Funded AI & A–Z Product',
      },
      label: {
        vi: 'ĐH FPT đầu tư 50M VNĐ & Tự làm chủ Web AI chạy thực tế A–Z',
        en: '50M VND FPTU Funding & Self-Built Production AI Web A–Z',
      },
    },
  ],
  pillarsSection: {
    eyebrow: { vi: 'GIÁ TRỊ CỐT LÕI', en: 'CORE VALUE PROPOSITION' },
    title: {
      vi: 'Cầu nối sắc bén giữa Nghiệp vụ chuyên sâu và Kỹ thuật triển khai',
      en: 'Bridging deep domain compliance with practical software engineering',
    },
    subtitle: {
      vi: 'Không chỉ viết tài liệu đặc tả trên giấy — tôi hiểu cấu trúc dữ liệu, API và hành vi người dùng cuối để thiết kế ra những giải pháp chạy mượt ngay từ bản vẽ đầu tiên.',
      en: 'Beyond static documentation — I understand data models, API contracts, and real user constraints so solutions stay feasible and scalable from day one.',
    },
    workflowTitle: {
      vi: 'Quy trình BA 4 bước chuẩn mực áp dụng xuyên suốt mọi dự án',
      en: '4-Stage BA Execution Blueprint Applied Across All Projects',
    },
    workflowSteps: [
      {
        step: '01',
        title: { vi: 'Khảo sát & Làm rõ Bài toán', en: 'Discovery & As-Is Gap' },
        desc: {
          vi: 'Phỏng vấn Stakeholder, gỡ rối kho biểu mẫu thực tế và xác định nút thắt vận hành.',
          en: 'Stakeholder workshops, form audits, and identifying operational bottlenecks.',
        },
      },
      {
        step: '02',
        title: { vi: 'Mô hình hóa Quy trình & Dữ liệu', en: 'To-Be & Data Modeling' },
        desc: {
          vi: 'Thiết kế BPMN, State Diagram, ERD, phân quyền RBAC và cấu trúc JSON/API mapping.',
          en: 'BPMN flows, state machines, ERDs, RBAC matrices, and JSON/API contracts.',
        },
      },
      {
        step: '03',
        title: { vi: 'Đặc tả URD/SRS & Prototype', en: 'URD/SRS & UX Prototyping' },
        desc: {
          vi: 'Lập bộ URD/SRS/FS/TS chuẩn hóa, dựng Figma/HTML Prototype đi demo chốt với khách hàng.',
          en: 'Comprehensive URD/SRS/FS/TS specs paired with interactive demos for sign-off.',
        },
      },
      {
        step: '04',
        title: { vi: 'Đồng hành Dev & Kiểm thử E2E', en: 'Dev Sync & E2E Testing' },
        desc: {
          vi: 'Giải đáp rule nghiệp vụ, hiệu chỉnh payload API, Unit Test luồng và nghiệm thu UAT.',
          en: 'Clarifying edge rules, API payload tuning, flow unit testing, and UAT delivery.',
        },
      },
    ],
  },
  projectsSection: {
    eyebrow: { vi: 'DỰ ÁN & CASE STUDY TIÊU BIỂU', en: 'FEATURED CASE STUDIES' },
    title: {
      vi: 'Từ hệ thống Chính phủ & SAP ERP đến Sản phẩm AI và Tư vấn Thương mại',
      en: 'From Government Platforms & SAP ERP to AI Products & Commerce Consulting',
    },
    subtitle: {
      vi: 'Chọn từng nhóm lĩnh vực hoặc bấm vào dự án bất kỳ để khám phá bối cảnh bài toán, sơ đồ luồng phân tích BA, tài liệu bàn giao và kết quả thực tế.',
      en: 'Filter by domain or open any card to inspect the problem framing, interactive BA workflow diagram, deliverables, and verified outcomes.',
    },
    filters: [
      { key: 'all' as const, label: { vi: 'Tất cả (8)', en: 'All (8)' } },
      { key: 'gov' as const, label: { vi: 'Chính phủ & Tích hợp', en: 'Gov & Enterprise' } },
      { key: 'sap' as const, label: { vi: 'SAP & ERP', en: 'SAP & ERP' } },
      { key: 'product' as const, label: { vi: 'Sản phẩm AI & Web A–Z', en: 'AI & A–Z Web Builds' } },
      { key: 'consulting' as const, label: { vi: 'Tư vấn Giải pháp B2B', en: 'B2B Solution Proposal' } },
    ],
    readDeepDive: { vi: 'Xem phân tích BA chi tiết', en: 'Inspect BA Case Study' },
    liveSite: { vi: 'Mở Web Live', en: 'Open Live Site' },
  },
  skillsSection: {
    eyebrow: { vi: 'NĂNG LỰC & KINH NGHIỆM BỔ TRỢ', en: 'SKILLS & ADDITIONAL EXPERIENCE' },
    title: {
      vi: 'Ma trận Kỹ năng BA, Domain & Công nghệ',
      en: 'BA, Domain & Technical Capabilities Matrix',
    },
    otherExpTitle: {
      vi: 'Các hệ thống nghiệp vụ khác đã triển khai tại FINT',
      en: 'Additional Enterprise & Aviation Systems Delivered at FINT',
    },
  },
  timelineSection: {
    eyebrow: { vi: 'HÀNH TRÌNH PHÁT TRIỂN', en: 'CAREER & ACADEMIC TIMELINE' },
    title: {
      vi: 'Lộ trình từ Kỹ thuật SAP ERP đến Business Analyst Thực chiến',
      en: 'Progression from SAP Software Engineering to Full-Cycle Business Analysis',
    },
  },
  consultingSection: {
    eyebrow: { vi: 'DỊCH VỤ TƯ VẤN & TRIỂN KHAI WEB', en: 'WEB & DIGITAL SOLUTION CONSULTING' },
    title: {
      vi: 'Vì sao nên làm Web & Hệ thống vận hành cùng một Business Analyst có gốc Tech?',
      en: 'Why build your Web or Ops Platform with a Tech-Savvy Business Analyst?',
    },
    subtitle: {
      vi: 'Thay vì chỉ nhận một giao diện đẹp nhưng rời rạc với quy trình thực tế, bạn được tư vấn bài bản từ mô hình kinh doanh, luồng khách hàng đến tối ưu chi phí vận hành và công nghệ triển khai.',
      en: 'Instead of receiving a pretty template disconnected from real operations, you get end-to-end business structuring, conversion-focused UX, and cost-efficient engineering.',
    },
  },
  contactSection: {
    eyebrow: { vi: 'KẾT NỐI & HỢP TÁC', en: 'GET IN TOUCH' },
    title: {
      vi: 'Sẵn sàng trao đổi về cơ hội BA hoặc bài toán giải pháp số của bạn',
      en: 'Let’s discuss BA opportunities or your next digital solution',
    },
    subtitle: {
      vi: 'Chọn mục đích liên hệ bên dưới để tạo nhanh nội dung trao đổi chuẩn xác và kết nối qua Email hoặc Zalo chỉ với một chạm.',
      en: 'Select your inquiry intent below to compose a structured brief and connect instantly via Email or Zalo.',
    },
  },
};

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: 'ba-core',
    roles: ['all', 'gov', 'erp', 'sap'],
    icon: 'workflow',
    eyebrow: { vi: '01 · NGHIỆP VỤ & TÀI LIỆU', en: '01 · ANALYSIS & DOCUMENTATION' },
    title: {
      vi: 'Chuẩn hóa quy trình phức tạp thành tài liệu sắc nét',
      en: 'Turning messy domain rules into crystal-clear specifications',
    },
    description: {
      vi: 'Thành thạo khảo sát As-Is/To-Be, tháo gỡ hàng trăm biểu mẫu phân mảnh thành hệ thống URD, SRS, FS/TS, BPMN và cấu trúc dữ liệu nhất quán để Dev triển khai không sai lệch.',
      en: 'Experienced in turning fragmented real-world paperwork and multi-actor processes into cohesive URDs, SRSs, FS/TS specs, BPMN diagrams, and testable acceptance criteria.',
    },
    highlights: [
      { vi: '24 URD v0.2 (210 UC) tại Phường Thanh Liệt', en: '24 URDs v0.2 (210 UCs) for Thanh Liet Gov' },
      { vi: '312 biểu mẫu động JSON tại Cục Tần Số', en: '312 Dynamic JSON eForms at Radio Frequency Dept' },
      { vi: '5 bộ tài liệu bàn giao chuẩn cho EVNICT', en: '5 official architecture & integration docs for EVNICT' },
    ],
  },
  {
    id: 'erp-gov',
    roles: ['all', 'gov', 'erp', 'sap'],
    icon: 'landmark',
    eyebrow: { vi: '02 · TƯ DUY HỆ THỐNG LỚN', en: '02 · GOV & SAP ERP MINDSET' },
    title: {
      vi: 'Kỷ luật quy trình từ SAP ERP đến Hệ thống Chính phủ',
      en: 'Enterprise rigor across SAP S/4HANA and E-Government',
    },
    description: {
      vi: 'Được đào tạo bài bản chuyên ngành SAP ERP tại ĐH FPT và thực tập thực chiến tại FPT Software (S/4HANA, MM/SD/FI-CO, ABAP), giúp xử lý chắc tay bài toán phân quyền, phê duyệt và toàn vẹn dữ liệu.',
      en: 'Formally trained in SAP Software Engineering at FPT University and FPT Software (S/4HANA, MM/SD/FI-CO, ABAP), bringing strict lifecycle, RBAC, and auditability discipline.',
    },
    highlights: [
      { vi: 'SAP S/4HANA, ABAP FS/TS & Transport Quality Gate', en: 'SAP S/4HANA, ABAP FS/TS & Transport Quality Gate' },
      { vi: 'Liên thông Cổng Dịch vụ công ↔ Hệ thống Cấp phép', en: 'National Public Service Portal ↔ Licensing Sync' },
      { vi: 'Thiết kế 4 module ERP nội bộ trên nền tảng Odoo', en: '4 Internal ERP modules designed on Odoo' },
    ],
  },
  {
    id: 'tech-builder',
    roles: ['all', 'erp', 'sap'],
    icon: 'code',
    eyebrow: { vi: '03 · KỸ THUẬT & THỰC THI A–Z', en: '03 · TECH-SAVVY EXECUTION' },
    title: {
      vi: 'Hiểu sâu công nghệ để thiết kế sản phẩm chạy thật',
      en: 'Engineering literacy that ships real, user-centric products',
    },
    description: {
      vi: 'Nền tảng Java/Web, SQL, REST API và kinh nghiệm trực tiếp lập trình Flutter + GPT API (CURA), Next.js 15 + Supabase + Gemini AI (Anytime Authentic) giúp tôi giao tiếp cùng ngôn ngữ với Developer và tự chủ triển khai web.',
      en: 'Hands-on background in Java/Web, SQL, REST APIs, Flutter + GPT AI (CURA), and Next.js 15 + Supabase (Anytime Authentic) enables seamless Dev collaboration and end-to-end delivery.',
    },
    highlights: [
      { vi: 'Tham gia phân tích & lập trình dự án CURA (ĐH FPT đầu tư 50M VNĐ)', en: 'BA & Flutter Dev on CURA student project (50M VND funded by FPTU)' },
      { vi: 'Xây dựng A–Z Showroom AI Anytime Authentic', en: 'Built A–Z AI Watch Showroom Anytime Authentic' },
      { vi: 'Unit Test luồng hệ thống & hiệu chỉnh API biểu mẫu', en: 'Flow Unit Testing & dynamic form API alignment' },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'thanh-liet-gov',
    slug: 'thanh-liet-gov',
    category: 'gov',
    roles: ['all', 'gov'],
    visualKind: 'gov-architecture',
    featured: true,
    title: {
      vi: 'Phần mềm Hỗ trợ Quản lý Địa bàn — UBND Phường Thanh Liệt',
      en: 'Municipal Governance & Data Platform — Thanh Liet Ward People’s Committee',
    },
    subtitle: {
      vi: 'Tiếp nhận bàn giao từ Senior BA, tái cấu trúc 228 biểu mẫu lộn xộn thành 24 bộ URD (210 UC) & SRS chuẩn hóa',
      en: 'Took over from Senior BA, restructured 228 fragmented forms into 24 unified URDs (210 UCs) & SRS specs',
    },
    organization: {
      vi: 'Công ty CP FINT · Khách hàng: UBND Phường Thanh Liệt',
      en: 'FINT JSC · Client: Thanh Liet Ward People’s Committee',
    },
    timeframe: { vi: '12/2026 – Hiện tại', en: 'Dec 2026 – Present' },
    role: {
      vi: 'Business Analyst (Chủ trì Tài liệu Thiết kế, URD/SRS & Demo Khách hàng)',
      en: 'Business Analyst (Lead URD/SRS Spec, UI Alignment & Client Demo)',
    },
    badge: { vi: 'Dự án Hiện tại · Gov Tech', en: 'Current Role · Gov Tech' },
    badgeTone: 'blue',
    keyHighlight: {
      vi: 'Điểm sáng: Tiếp nhận dự án từ Senior BA, một mình gỡ rối 228 biểu mẫu thành 24 bộ URD v0.2 chuẩn hóa & trực tiếp Demo chốt với UBND Phường.',
      en: 'Key Impact: Assumed handover from Senior BA, restructured 228 forms into 24 unified URDs v0.2 & led live Ward client demos.',
    },
    shortSummary: {
      vi: 'Tiếp nhận bàn giao từ Senior BA, gỡ rối 228 biểu mẫu phân mảnh, trực tiếp Demo giao diện mới với UBND Phường và hoàn thiện 24 URD v0.2 (210 UC) + SRS.',
      en: 'Assumed handover from Senior BA, restructured 228 fragmented forms into 24 URD v0.2 specs (210 UCs) + SRS and led live Ward client demos.',
    },
    summary: {
      vi: 'Tiếp nhận bàn giao hệ thống quản lý địa bàn quy mô 5 phòng chuyên môn với kho tài liệu và 228 biểu mẫu khảo sát vốn bị phân mảnh từ giai đoạn trước. Sắp xếp lại toàn bộ luồng nghiệp vụ, thống nhất giao diện demo với UBND Phường và hoàn thiện bộ 24 tài liệu URD v0.2 (210 Use Cases / 1.072 giao dịch) cùng SRS.',
      en: 'Assumed ownership from a Senior BA on a 5-department municipal platform weighed down by 228 scattered survey forms. Re-architected workflows, aligned clean 100% Vietnamese UI prototypes with team & ward officials, and authored 24 URD v0.2 documents (210 Use Cases / 1,072 transactions) plus SRS.',
    },
    problem: {
      vi: 'Khi tiếp nhận bàn giao từ người cũ, dự án có luồng lõi tương đối rõ nhưng chứa hàng trăm biểu mẫu và tài liệu khảo sát sắp xếp lộn xộn qua nhiều đợt chỉnh sửa (87 UC hợp đồng ban đầu vs 450+ UC khảo sát thực tế), gây khó hiểu cho đội Dev và lệch chuẩn khi đối chiếu giao diện.',
      en: 'Upon handover, although core flows were conceptually straightforward, hundreds of survey forms and draft files across overlapping waves (87 contract UCs vs. 450+ field UCs) created severe ambiguity for developers and inconsistencies across UI mockups.',
    },
    approach: [
      {
        vi: 'Đọc sâu toàn bộ kho mã nguồn, tài liệu khảo sát 5 phòng chuyên môn (228 biểu mẫu) và phân loại rạch ròi phạm vi Hợp đồng vs Mở rộng có kiểm soát.',
        en: 'Audited the full repository, 228 departmental survey forms, and reconciled contract scope vs. controlled Phase-1 expansion.',
      },
      {
        vi: 'Tái cấu trúc hệ thống Use Case và quy hoạch lại thành 24 bộ URD v0.2 (210 UC: 87 UC hợp đồng + 123 UC mở rộng ATTP, Y tế, Kinh tế trên 14 lĩnh vực).',
        en: 'Re-organized the entire specification into 24 cohesive URD v0.2 modules (210 UCs: 87 core + 123 controlled Food Safety, Health & Economics UCs across 14 domains).',
      },
      {
        vi: 'Phối hợp đội ngũ lên lại ý tưởng giao diện trực quan, chuẩn hóa 4 luật UI thống nhất và trực tiếp đi Demo thuyết phục khách hàng UBND Phường Thanh Liệt.',
        en: 'Collaborated with the team to redesign intuitive UI flows under strict Vietnamese UI rules and led live solution demos with Thanh Liet officials.',
      },
      {
        vi: 'Hoàn thiện bộ Tài liệu Thiết kế, URD & SRS chi tiết (bao gồm Biểu nhập liệu động & 10 Biểu lưới chỉ tiêu Kinh tế), lập kế hoạch Unit Test và End-to-End Functional Test.',
        en: 'Delivered complete Design, URD & SRS packages (covering dynamic forms and 10 Economic formula-grid reports), preparing for Unit Test and E2E Functional Testing.',
      },
    ],
    deliverables: [
      { vi: '24 tài liệu URD v0.2 (210 Use Cases, 659 mã chức năng, 1.072 giao dịch)', en: '24 URD v0.2 Specifications (210 Use Cases, 659 feature codes, 1,072 transactions)' },
      { vi: 'Bộ tài liệu Thiết kế hệ thống & SRS chi tiết cho 5 nhóm phân hệ', en: 'System Design & Detailed SRS Documentation across 5 functional pillars' },
      { vi: 'Nguyên mẫu giao diện chuẩn hóa & Biên bản đối soát lệch trường UI vs URD', en: 'Standardized UI Prototypes & UI-vs-URD Gap Reconciliation Matrix' },
      { vi: 'Kịch bản Unit Test & Function Test End-to-End chuẩn bị nghiệm thu', en: 'Unit Test & End-to-End Functional Test Plan for acceptance' },
    ],
    outcomes: [
      {
        vi: 'Chuyển hóa kho biểu mẫu rời rạc thành “Single Source of Truth” thống nhất giữa BA, khách hàng UBND Phường và 5 lập trình viên.',
        en: 'Transformed fragmented legacy specs into a single source of truth aligned across BA, client stakeholders, and 5 developers.',
      },
      {
        vi: 'Buổi Demo với UBND Phường Thanh Liệt thông qua cấu trúc luồng xử lý, danh mục và giao diện nhập liệu tinh gọn mới.',
        en: 'Successfully demoed and secured alignment from Thanh Liet People’s Committee on streamlined workflows and form UX.',
      },
    ],
    metrics: [
      { value: '24 URD', label: { vi: 'Chuẩn hóa v0.2', en: 'Unified v0.2 Docs' } },
      { value: '210 UC', label: { vi: '14 Lĩnh vực', en: '14 Gov Domains' } },
      { value: '228', label: { vi: 'Biểu mẫu rà soát', en: 'Forms Audited' } },
      { value: '5 Phòng', label: { vi: 'Chuyên môn UBND', en: 'Ward Departments' } },
    ],
    tools: ['URD / SRS', 'BPMN 2.0', 'HTML Prototype', 'PostgreSQL', 'Angular MFE', 'Git / GitHub'],
    baProcessSteps: [
      {
        phase: { vi: 'Bước 01 · Tiếp nhận', en: 'Step 01 · Handover Audit' },
        title: { vi: 'Gỡ rối 228 biểu mẫu & phạm vi', en: 'Audit 228 Forms & Scope Drift' },
        detail: {
          vi: 'Phân loại lại tài liệu bàn giao từ Senior BA, tách bạch dữ liệu rác/trùng lặp với 87 UC hợp đồng và 123 UC mở rộng.',
          en: 'Sorted legacy artifacts from prior BA, separating stale drafts from the 87 contract UCs and 123 expansion UCs.',
        },
        artifact: 'Scope Matrix & 228 Forms Audit',
      },
      {
        phase: { vi: 'Bước 02 · Tái cấu trúc', en: 'Step 02 · UI & Flow Redesign' },
        title: { vi: 'Sắp xếp luồng & Demo UBND Phường', en: 'Restructure UX & Ward Demo' },
        detail: {
          vi: 'Cùng team thiết kế lại luồng màn hình rõ ràng, thống nhất quy tắc bảng/nút/phê duyệt và trực tiếp demo chốt phương án với UBND Phường.',
          en: 'Re-designed clean screen flows with the team and conducted live demos with Thanh Liet Ward stakeholders.',
        },
        artifact: 'UI Prototype & Client Sign-off',
      },
      {
        phase: { vi: 'Bước 03 · Đặc tả chuẩn', en: 'Step 03 · URD & SRS' },
        title: { vi: 'Hoàn thiện 24 URD v0.2 & SRS', en: 'Author 24 URD v0.2 & SRS' },
        detail: {
          vi: 'Truy vết 100% mã chức năng, khóa Upsert Excel, phân quyền phòng ban và luồng 10 biểu lưới chỉ tiêu kinh tế.',
          en: '100% traceability across feature IDs, Excel Upsert keys, department RBAC, and 10 formula-driven economic grids.',
        },
        artifact: '24 URDs + SRS Package',
      },
      {
        phase: { vi: 'Bước 04 · Kiểm chứng', en: 'Step 04 · Verification' },
        title: { vi: 'Đối soát Dev & Test End-to-End', en: 'Dev Sync & E2E Flow Testing' },
        detail: {
          vi: 'Rà soát chênh lệch giữa code nhánh kỹ thuật và URD v0.2, chuẩn bị thực thi Unit Test và Function Test toàn luồng.',
          en: 'Tracked UI/API drift against URD v0.2 and prepared full Unit Test and E2E Functional Test execution.',
        },
        artifact: 'Drift Log & E2E Test Suite',
      },
    ],
  },
  {
    id: 'cuc-tan-so-eform',
    slug: 'cuc-tan-so-eform',
    category: 'gov',
    roles: ['all', 'gov'],
    visualKind: 'eform-pipeline',
    featured: true,
    title: {
      vi: 'Hệ thống Dịch vụ công & Cấp phép — Cục Tần số Vô tuyến điện',
      en: 'Public Service Portal & Spectrum Licensing — Radio Frequency Authority',
    },
    subtitle: {
      vi: 'Chuẩn hóa 312 biểu mẫu động, hiệu chỉnh API biểu mẫu, đặc tả Mapping Bản khai – Tần số – Giấy phép – Thông báo phí & Kiểm thử luồng',
      en: 'Configured 312 dynamic eForms, tuned form APIs, specified Declaration–Frequency–License–Fee mapping & executed flow unit tests',
    },
    organization: {
      vi: 'Công ty CP FINT · Cục Tần số Vô tuyến điện',
      en: 'FINT JSC · Authority of Radio Frequency Management',
    },
    timeframe: { vi: '02/2026 – 12/2026', en: 'Feb 2026 – Dec 2026' },
    role: {
      vi: 'Business Analyst (eForm Architecture, Domain Mapping, Solution Proposal & Flow Testing)',
      en: 'Business Analyst (eForm Architecture, Domain Mapping, Solution Proposal & Flow Testing)',
    },
    badge: { vi: '312 Biểu mẫu động · DVC', en: '312 Dynamic eForms · Gov' },
    badgeTone: 'violet',
    keyHighlight: {
      vi: 'Điểm sáng: Làm chủ 312 biểu mẫu động JSON, trực tiếp hiệu chỉnh API, đặc tả Mapping Tần số – 16 Giấy phép – Thông báo phí & Unit Test toàn luồng.',
      en: 'Key Impact: Owned 312 dynamic JSON eForms, tuned API contracts, specified Spectrum–16 Licenses–Fee mapping & ran E2E flow unit tests.',
    },
    shortSummary: {
      vi: 'Cấu hình 312 biểu mẫu động JSON, hiệu chỉnh API biểu mẫu, đặc tả Mapping Bản khai – Tần số – 16 Giấy phép – Thông báo phí và tự Unit Test luồng hệ thống.',
      en: 'Configured 312 JSON eForms, tuned form APIs, specified Declaration–Spectrum–16 Licenses–Fee mapping, and ran system flow unit tests.',
    },
    summary: {
      vi: 'Tham gia xuyên suốt từ giai đoạn cấu hình 312 biểu mẫu động liên thông Cổng Dịch vụ công đến đặc tả nghiệp vụ lõi của phần mềm cấp phép tần số: mapping Bản khai -> Tính toán/Ấn định tần số -> Giấy phép -> Thông báo phí (Cấp quyền, Băng tần, Vệ tinh, Chậm nộp), hiệu chỉnh API biểu mẫu động, đề xuất giải pháp cho khách hàng và Unit Test luồng hệ thống.',
      en: 'Core BA across the full lifecycle from configuring 312 dynamic Form.io schemas for National Public Service Portal sync to deep domain specifications: Declaration -> Frequency Assignment Engine -> License Generation -> Fee Notices (Spectrum Auction, Annual/Re-issuance, Satellite Orbit, Late Penalty), dynamic form API tuning, client solution proposals, and system flow unit testing.',
    },
    problem: {
      vi: 'Thủ tục cấp phép tần số vô tuyến điện có hàng chục loại bản khai chuyên ngành (Hàng không, Hàng hải, Trunking, Vệ tinh...) với hàng trăm trường kỹ thuật biến thiên. Dữ liệu giữa Cổng DVC (FormBuilder), Engine tính toán tần số, Giấy phép đầu ra và Thông báo phí cần khớp tuyệt đối về cấu trúc JSON, tên trường API và quy tắc kiểm tra nghiệp vụ.',
      en: 'Radio spectrum licensing spans dozens of technical declaration forms (Aviation, Trunking, Satellite, Maritime) with hundreds of conditional fields. JSON schemas, API field names, validation rules, frequency calculation mappings, licenses, and fee notices needed strict end-to-end alignment across portals.',
    },
    approach: [
      {
        vi: 'Cấu hình, sửa cấu trúc JSON, validation rules cho 312 biểu mẫu động (eForm / Form.io) và trực tiếp hiệu chỉnh tên/cấu trúc API biểu mẫu động để đồng bộ chuẩn giữa FE và BE.',
        en: 'Configured and patched JSON schemas and validation rules for 312 dynamic eForms, and tuned dynamic form API field names/payloads for FE–BE parity.',
      },
      {
        vi: 'Đặc tả bảng Mapping chi tiết từ Bản khai (`1a, 1b, 1c, 1d, 1đ, 1e, 1g1, 1g2, 1h, 1h1, 1i, 1m, NĐ88`) sang Engine Tính toán/Ấn định tần số (`CHIRplus`, `HTZ`, dải VHF ICAO) và 16 Mẫu Giấy phép (`NQ66.18`).',
        en: 'Specified field-level mappings from 13+ Declaration templates to Frequency Calculation/Assignment (`CHIRplus`, `HTZ`, ICAO VHF) and 16 License templates (`NQ66.18`).',
      },
      {
        vi: 'Phân tích & chuẩn hóa cụm Thông báo phí (TB phí/lệ phí, TB tiền cấp quyền đấu giá/cấp lại/hàng năm, TBP Băng tần & Quỹ đạo vệ tinh, Tiền chậm nộp) và xử lý CR tạo GP bỏ qua bước tính toán tần số.',
        en: 'Specified Fee Notice modules (Fee/Charge, Spectrum Right Auction/Re-issue/Annual, Band & Satellite Orbit Fee Notices, Late Penalty) plus CRs allowing license creation bypassing frequency calculation.',
      },
      {
        vi: 'Thiết kế luồng Hồ sơ thẩm quyền Sở phát hành ngoài nền tảng & luồng Văn thư nộp hồ sơ một cửa; đề xuất giải pháp nghiệp vụ cho khách hàng và tự thực hiện Unit Test luồng hệ thống.',
        en: 'Designed Off-Platform Provincial Issuance & Clerical One-Stop Intake workflows; proposed client workarounds and executed system flow Unit Tests.',
      },
    ],
    deliverables: [
      { vi: '312 cấu hình JSON Schema biểu mẫu động & bộ API Mapping chuẩn hóa', en: '312 Dynamic eForm JSON Schemas & Harmonized API Field Contracts' },
      { vi: 'Bộ đặc tả Mapping Bản khai ↔ Tính toán Tần số ↔ 16 Mẫu Giấy phép', en: 'End-to-End Mapping Specs: Declaration ↔ Frequency Engine ↔ 16 Licenses' },
      { vi: 'Đặc tả cụm Thông báo phí (Cấp quyền, Băng tần, Quỹ đạo vệ tinh, Tiền chậm nộp)', en: 'Fee Notice Specifications (Spectrum Rights, Band, Satellite Orbit, Late Fees)' },
      { vi: 'Luồng Sở phát hành ngoài nền tảng, Văn thư nộp hồ sơ & Kết quả Unit Test luồng', en: 'Off-Platform Issuance & Clerical Intake Flows + Flow Unit Test Verification' },
    ],
    outcomes: [
      {
        vi: 'Thông suốt luồng tự động đẩy dữ liệu bản khai từ Cổng Dịch vụ công sang phần mềm cấp phép, giảm sai lệch trường dữ liệu khi xuất Giấy phép Word & Thông báo phí.',
        en: 'Seamless automated dossier transfer from the Public Service Portal into the licensing engine, eliminating field mismatches in generated Word licenses and fee notices.',
      },
      {
        vi: 'Giúp đội Dev xử lý nhanh các ca nghiệp vụ hóc búa (đa thiết bị, đơn công tính phí 1 lần, văn thư đính kèm ngoài nền tảng) qua sơ đồ Mermaid/State Diagram rõ ràng.',
        en: 'Unblocked engineering sprints on complex edge cases (multi-device declarations, simplex single-fee rule, off-platform attachments) via clear Mermaid & state diagrams.',
      },
    ],
    metrics: [
      { value: '312', label: { vi: 'Biểu mẫu động JSON', en: 'Dynamic eForms' } },
      { value: '16+', label: { vi: 'Mẫu Giấy phép NQ66.18', en: 'License Templates' } },
      { value: '10 Tháng', label: { vi: 'Gắn bó 02–12/2026', en: 'Feb – Dec 2026' } },
      { value: 'E2E', label: { vi: 'Unit Test & Giải pháp', en: 'Flow Test & Solutions' } },
    ],
    tools: ['FormBuilder / Form.io', 'JSON Schema', 'REST API Mapping', 'Mermaid / State Diagram', 'Git', 'Unit Testing'],
    baProcessSteps: [
      {
        phase: { vi: 'Bước 01 · eForm & API', en: 'Step 01 · eForm & API' },
        title: { vi: 'Chuẩn hóa 312 Biểu mẫu động', en: '312 eForms & API Alignment' },
        detail: {
          vi: 'Sửa trực tiếp biểu mẫu động, cấu hình validation rules và hiệu chỉnh tên/cấu trúc JSON API đồng bộ với Backend.',
          en: 'Edited dynamic form schemas, validation rules, and aligned API field names across FormBuilder and Backend.',
        },
        artifact: '312 JSON Schemas & API Patches',
      },
      {
        phase: { vi: 'Bước 02 · Mapping lõi', en: 'Step 02 · Core Mapping' },
        title: { vi: 'Bản khai → Tần số → Giấy phép', en: 'Declaration → Spectrum → License' },
        detail: {
          vi: 'Mapping chi tiết từng mục mẫu 1a–1m sang Engine tính toán, làm tròn công suất, dải VHF ICAO và 16 mẫu giấy phép.',
          en: 'Mapped forms 1a–1m into spectrum engines, power rounding rules, ICAO VHF bands, and 16 output license templates.',
        },
        artifact: 'Mapping Matrices & CR v1.0.8',
      },
      {
        phase: { vi: 'Bước 03 · Phí & Luồng mới', en: 'Step 03 · Fees & Flows' },
        title: { vi: 'Thông báo phí & Sở ngoài nền tảng', en: 'Fee Notices & Off-Platform Flow' },
        detail: {
          vi: 'Đặc tả TBP Băng tần, Quỹ đạo vệ tinh, Tiền cấp quyền, Tiền chậm nộp và luồng hồ sơ Sở phát hành ngoài nền tảng.',
          en: 'Authored specs for Band/Satellite/Rights/Late Fee notices and designed the Off-Platform Issuance workflow.',
        },
        artifact: 'TBP Specs & Mermaid State Flows',
      },
      {
        phase: { vi: 'Bước 04 · Giải pháp & Test', en: 'Step 04 · Solutions & QA' },
        title: { vi: 'Đề xuất khách hàng & Unit Test luồng', en: 'Client Proposals & Flow Unit Test' },
        detail: {
          vi: 'Đề xuất phương án xử lý nghiệp vụ với khách hàng, trả lời câu hỏi Dev và tự thực hiện Unit Test theo từng luồng hệ thống.',
          en: 'Delivered client solution proposals, resolved Dev Q&A blockers, and executed Unit Tests across system flows.',
        },
        artifact: 'Client Proposals & Test Cases',
      },
    ],
  },
  {
    id: 'anytime-authentic-cso',
    slug: 'anytime-authentic-cso',
    category: 'product',
    roles: ['all'],
    visualKind: 'watch-luxury',
    featured: true,
    liveUrl: 'https://anytime-authentic.vercel.app',
    title: {
      vi: 'Anytime Authentic — Showroom Số & Quản trị AI Đồng hồ Chính hãng',
      en: 'Anytime Authentic — Luxury Watch Digital Showroom & AI Operations Suite',
    },
    subtitle: {
      vi: 'Tự làm chủ từ A–Z (Phân tích kinh doanh, Thiết kế CSDL 2 tầng, UI/UX Luxury, Lập trình Full-stack & Tích hợp AI)',
      en: 'Built End-to-End (Business Scoping, 2-Tier ERD, Luxury UI/UX, Full-stack Engineering & Gemini AI)',
    },
    organization: {
      vi: 'Dự án Tư vấn & Xây dựng Độc lập (CSO)',
      en: 'Independent Client Product (CSO)',
    },
    timeframe: { vi: '2026 · Production Live', en: '2026 · Production Live' },
    role: {
      vi: 'Product Owner, Business Analyst, UI/UX Designer & Full-stack Developer (A–Z)',
      en: 'Product Owner, Business Analyst, UI/UX Designer & Full-stack Developer (A–Z)',
    },
    badge: { vi: 'Live Production · A–Z', en: 'Live Production · A–Z' },
    badgeTone: 'amber',
    keyHighlight: {
      vi: 'Điểm sáng: Tự làm chủ 100% từ PRD, ERD 2 tầng đến code Next.js 15 + Gemini AI Smart Paste (<60s đăng bài) đang chạy Production thực tế.',
      en: 'Key Impact: 100% A–Z ownership from PRD & 2-tier ERD to live Next.js 15 + Gemini AI Smart Paste (<60s publishing) in production.',
    },
    shortSummary: {
      vi: 'Xây dựng trọn gói A–Z Showroom đồng hồ cao cấp với Smart Paste AI (<60s đăng bài), tách nền WASM $0 và Showroom 3D Studio đang chạy thực tế.',
      en: 'Built A–Z luxury watch showroom featuring Gemini Smart Paste AI (<60s listing), $0 WASM background removal, and 3D Studio live in production.',
    },
    summary: {
      vi: 'Xây dựng trọn gói nền tảng Showroom số cho thương hiệu đồng hồ cao cấp Anytime Authentic. Giải quyết triệt để 4 nút thắt của người bán đa kênh (trôi bài Facebook/Zalo, lệch định vị trên sàn rao vặt, nhập liệu thủ công chậm và chi phí hạ tầng) bằng Smart Paste AI (<60s), tách nền ảnh WASM 0đ trên trình duyệt, Showroom 3D Studio và bộ lọc 15 nhóm thuộc tính chuẩn Chrono24.',
      en: 'Delivered a complete luxury watch digital showroom and admin operations suite from scratch. Solved multi-channel pain points via Gemini-powered Smart Paste AI (<60s post-to-structured listing), $0 browser WASM background removal, 3D Studio inspection mode, 15-dimension watch filtering, and 1-click multi-channel export.',
    },
    problem: {
      vi: 'Đồng hồ cao cấp (hàng chục – hàng trăm triệu VNĐ) không bán qua nút “Thêm vào giỏ”, mà cần độ tin cậy, ảnh sắc nét, bộ lọc chuẩn size cổ tay/độ nguyên zin và phản hồi nhanh. Chủ shop lại không chuyên IT, quen đăng bài văn bản tự do trên Facebook, Zalo, Phố Mua Bán, Chợ Tốt nên tốn nhiều giờ nhập liệu lặp lại.',
      en: 'High-ticket luxury watches require trust, wrist-size & originality transparency, and consultative leads rather than generic shopping carts. Meanwhile, the non-technical owner spent hours manually re-posting free-form listings across Facebook, Zalo, and collector forums.',
    },
    approach: [
      {
        vi: 'Viết bộ tài liệu PRD, Use Cases, Business Rules và thiết kế ERD 2 tầng tách bạch `watches` (mẫu chuẩn) & `listings` (từng chiếc thực tế) trên Supabase PostgreSQL.',
        en: 'Authored PRD, Use Cases, Business Rules, and architected a 2-tier PostgreSQL ERD separating catalog `watches` from individual `listings`.',
      },
      {
        vi: 'Xây dựng Smart Paste AI (Regex + Gemini Flash) tự bóc tách 40+ thông số đồng hồ & quy đổi giá tiếng Việt (“94tr8”, “1ty25”) trong dưới 60 giây, kèm Bulk Import lô bài cũ.',
        en: 'Built Hybrid Smart Paste AI (Regex + Gemini Flash) extracting 40+ watch specs and Vietnamese price shorthand in under 60s, plus historical Bulk Import.',
      },
      {
        vi: 'Triển khai nén ảnh WebP & tách nền ảnh $0 bằng WebAssembly ngay trên trình duyệt, tích hợp chế độ Showroom 3D Studio (Tilt/Parallax & `.glb`) và 1-Click Copy đa kênh.',
        en: 'Engineered $0 client-side WebP compression & WASM background removal, 3D Studio showcase mode (`.glb` + parallax), and 1-click multi-channel post export.',
      },
      {
        vi: 'Thiết kế Storefront chuẩn SEO từng mã `Ref`, hover card tự trượt 4 góc ảnh, bảng so sánh 3 mẫu và Dashboard đo lường lượt xem/Inbox kèm Cố vấn Marketing AI.',
        en: 'Crafted an SEO-optimized storefront by `Ref` code, 4-angle hover sliders, 3-watch comparison matrix, and an analytics + AI marketing advisor dashboard.',
      },
    ],
    deliverables: [
      { vi: 'Website Production Live (`anytime-authentic.vercel.app`) & Phân khu `/admin` tiếng Việt', en: 'Live Storefront (`anytime-authentic.vercel.app`) & Vietnamese `/admin` Portal' },
      { vi: 'Bộ tài liệu PRD, Kiến trúc Hệ thống, ERD & Đặc tả API hoàn chỉnh', en: 'Full PRD, System Architecture, PostgreSQL ERD & API Contracts' },
      { vi: 'Module Smart Paste AI, Bulk Import, 3D Studio & Dashboard Thống kê', en: 'Smart Paste AI, Bulk Import, 3D Studio & Analytics Dashboard' },
    ],
    outcomes: [
      {
        vi: 'Rút ngắn thời gian đăng bán 1 chiếc đồng hồ từ ~15 phút gõ tay xuống dưới 60 giây nhờ Smart Paste AI.',
        en: 'Cut single-watch publishing time from ~15 minutes of manual entry to under 60 seconds via Smart Paste AI.',
      },
      {
        vi: 'Chi phí vận hành hạ tầng khởi đầu gần như $0/tháng nhờ tối ưu kiến trúc Serverless (Vercel + Supabase + Client WASM).',
        en: 'Achieved near-$0/month baseline infrastructure cost through Serverless + client-side WASM media processing.',
      },
    ],
    metrics: [
      { value: '< 60s', label: { vi: 'Đăng bài Smart Paste AI', en: 'AI Listing Publish' } },
      { value: '15+', label: { vi: 'Chiều lọc thông số', en: 'Filter Dimensions' } },
      { value: '$0 / mo', label: { vi: 'Tách nền WASM & Infra', en: 'WASM Cutout & Infra' } },
      { value: '100%', label: { vi: 'Tự chủ A–Z', en: 'End-to-End Ownership' } },
    ],
    tools: ['Next.js 15', 'TypeScript', 'Tailwind CSS v4', 'Supabase PostgreSQL', 'Gemini Flash AI', 'WASM 3D/Cutout', 'Vercel'],
    baProcessSteps: [
      {
        phase: { vi: 'Bước 01 · Business Case', en: 'Step 01 · Business Case' },
        title: { vi: 'Phân tích 4 nút thắt đa kênh', en: 'Analyze Multi-Channel Pain Points' },
        detail: {
          vi: 'Khảo sát thói quen bán trên FB/Zalo/Phố Mua Bán/Chợ Tốt; loại bỏ giỏ hàng thanh toán online (Non-goal) để tập trung vào chuyển đổi Zalo/Messenger/Form giá tốt.',
          en: 'Studied FB/Zalo/collector forum workflows; intentionally skipped checkout carts in favor of high-trust Zalo/Messenger/Inquiry conversion.',
        },
        artifact: 'PRD & Non-Goals Matrix',
      },
      {
        phase: { vi: 'Bước 02 · Data & AI', en: 'Step 02 · Data & AI' },
        title: { vi: 'ERD 2 tầng & Smart Paste AI', en: '2-Tier ERD & Smart Paste AI' },
        detail: {
          vi: 'Tách bảng `watches` (thông số gốc) và `listings` (tình trạng từng chiếc); thiết kế parser Regex + Gemini Flash tự điền 40+ trường.',
          en: 'Modeled `watches` vs `listings` schema and designed a Regex + Gemini Flash hybrid parser for 40+ technical watch fields.',
        },
        artifact: 'ERD & Hybrid Parser Spec',
      },
      {
        phase: { vi: 'Bước 03 · Build & UX', en: 'Step 03 · Build & UX' },
        title: { vi: 'Storefront Luxury & Admin $0', en: 'Luxury Storefront & $0 Admin' },
        detail: {
          vi: 'Code Next.js 15 + Supabase RLS + tách nền WASM trên trình duyệt, hover 4 góc ảnh, so sánh 3 đồng hồ và Google SSO.',
          en: 'Built Next.js 15 + Supabase RLS + browser WASM cutout, 4-angle hover cards, 3-watch compare, and Google SSO.',
        },
        artifact: 'Full-stack Production App',
      },
      {
        phase: { vi: 'Bước 04 · Vận hành', en: 'Step 04 · Growth Loop' },
        title: { vi: 'SEO theo mã Ref & AI Advisor', en: 'Ref-Code SEO & AI Advisor' },
        detail: {
          vi: 'Biến kho “Đã giao lưu” thành tài sản SEO dài hạn và đo lường hành vi lọc/xem để AI gợi ý chiến lược nhập hàng & tiếp thị.',
          en: 'Turned sold archive into long-tail SEO assets and wired view/filter telemetry into an AI marketing advisor.',
        },
        artifact: 'Live Site & Analytics Loop',
      },
    ],
  },
  {
    id: 'cura-gi-scanner',
    slug: 'cura-gi-scanner',
    category: 'product',
    roles: ['all'],
    visualKind: 'cura-phone',
    featured: true,
    title: {
      vi: 'CURA — Ứng dụng AI Quét Thực phẩm & Chỉ số Đường huyết (GI)',
      en: 'CURA — AI Food Scanner & Glycemic Index (GI) Mobile App',
    },
    subtitle: {
      vi: 'Dự án sinh viên được Đại học FPT đầu tư 50.000.000 VNĐ · Phân tích nghiệp vụ & Lập trình Flutter + GPT API',
      en: 'Student project funded 50,000,000 VND by FPT University · Business Analysis & Flutter + GPT API Development',
    },
    organization: {
      vi: 'Dự án Sinh viên @ Đại học FPT (Đầu tư 50 Triệu VNĐ)',
      en: 'Student Project @ FPT University (50M VND Funded)',
    },
    timeframe: { vi: '2024 – 2025 · Thời sinh viên', en: '2024 – 2025 · University Project' },
    role: {
      vi: 'Business Analyst & Mobile Developer (Flutter)',
      en: 'Business Analyst & Mobile Developer (Flutter)',
    },
    badge: { vi: 'Đầu tư 50 Triệu · ĐH FPT', en: '50M VND Funded · FPTU' },
    badgeTone: 'emerald',
    keyHighlight: {
      vi: 'Điểm sáng: Nhận vốn đầu tư 50.000.000 VNĐ từ ĐH FPT; trực tiếp đảm nhiệm cả Phân tích nghiệp vụ (Figma) lẫn Lập trình Flutter + GPT API.',
      en: 'Key Impact: Secured 50,000,000 VND funding from FPT University while handling both Business Analysis (Figma) and Flutter + GPT API coding.',
    },
    shortSummary: {
      vi: 'Ứng dụng Flutter tích hợp GPT API nhận diện thực phẩm và tra cứu chỉ số đường huyết (GI); được Đại học FPT đầu tư 50.000.000 VNĐ.',
      en: 'Flutter mobile app using GPT API for meal recognition and Glycemic Index (GI) tracking; funded 50,000,000 VND by FPT University.',
    },
    summary: {
      vi: 'Tham gia phân tích nghiệp vụ, thiết kế luồng sản phẩm và lập trình ứng dụng di động CURA giúp người bệnh tiểu đường và người ăn kiêng theo dõi chỉ số đường huyết (GI) qua thao tác chụp ảnh món ăn. Ứng dụng xây dựng trên Flutter kết hợp API AI GPT để nhận diện món ăn, tra cứu ngưỡng GI và đưa ra gợi ý khẩu phần — nhận được gói đầu tư 50.000.000 VNĐ từ Trường Đại học FPT.',
      en: 'Contributed as Business Analyst and Flutter developer on CURA, a mobile app helping diabetic and health-conscious users check Glycemic Index (GI) by snapping meal photos. Built with Flutter and OpenAI GPT API for dish recognition, GI lookup, and portion suggestions — receiving 50,000,000 VND funding from FPT University.',
    },
    problem: {
      vi: 'Người tiểu đường hoặc tiền tiểu đường tại Việt Nam rất khó tra cứu chỉ số đường huyết (GI) của các món ăn thuần Việt (phở, cơm tấm, bún, trái cây nhiệt đới) vì bảng dinh dưỡng rời rạc, khó nhớ và mất nhiều bước nhập liệu thủ công vào app calo truyền thống.',
      en: 'Managing Glycemic Index (GI) for Vietnamese daily dishes is notoriously difficult due to scattered nutrition tables and tedious manual calorie logging that causes user drop-off.',
    },
    approach: [
      {
        vi: 'Phân tích hành vi người dùng tiểu đường/ăn kiêng, xây dựng Value Proposition, Persona, User Journey và thiết kế giao diện Mobile UX trên Figma.',
        en: 'Researched user habits, defined Value Proposition, Personas, and designed the end-to-end mobile UX flows in Figma.',
      },
      {
        vi: 'Lập trình ứng dụng đa nền tảng bằng Flutter, thiết kế luồng chụp/tải ảnh thực phẩm tối giản trong 3 giây.',
        en: 'Developed the cross-platform mobile client in Flutter with a frictionless 3-second camera-to-insight scanning flow.',
      },
      {
        vi: 'Tích hợp OpenAI GPT API kèm bộ Prompt phân tách thành phần món ăn, đối chiếu ngưỡng GI (Thấp <55, Trung bình 56–69, Cao >=70) và sinh khuyến nghị thay thế thực tế.',
        en: 'Integrated GPT AI API with structured nutrition prompts to recognize dishes, score GI tiers (Low <55, Medium 56–69, High >=70), and suggest healthier swaps.',
      },
      {
        vi: 'Chuẩn bị tài liệu sản phẩm, phân tích bài toán giá trị và trình bày demo để nhận gói hỗ trợ/đầu tư 50.000.000 VNĐ từ Đại học FPT.',
        en: 'Prepared product documentation, value-case analysis, and live demo to receive 50,000,000 VND project funding from FPT University.',
      },
    ],
    deliverables: [
      { vi: 'Ứng dụng Mobile Flutter hoàn chỉnh kết nối GPT AI Vision/Text API', en: 'Working Flutter Mobile App integrated with GPT AI API' },
      { vi: 'Bộ thiết kế UI/UX & Product Spec trên Figma cho toàn bộ luồng ứng dụng', en: 'Complete Figma UI/UX System & Product Requirement Specs' },
      { vi: 'Hồ sơ sản phẩm & Bản demo nhận gói đầu tư 50.000.000 VNĐ từ ĐH FPT', en: 'Product Deck & Demo receiving 50M VND University Funding' },
    ],
    outcomes: [
      {
        vi: 'Dự án được Trường Đại học FPT đánh giá khả thi và cấp khoản đầu tư 50.000.000 VNĐ từ thời sinh viên.',
        en: 'Validated by FPT University review panel and awarded 50,000,000 VND student project funding.',
      },
      {
        vi: 'Tích lũy kinh nghiệm thực tế khi vừa phân tích nhu cầu người dùng, thiết kế Figma vừa trực tiếp code Flutter kết nối GPT API.',
        en: 'Gained practical experience uniting user discovery, Figma prototyping, and hands-on Flutter + GPT API engineering.',
      },
    ],
    metrics: [
      { value: '50M VNĐ', label: { vi: 'Đầu tư từ ĐH FPT', en: 'FPTU Investment' } },
      { value: 'Flutter', label: { vi: 'Cross-platform App', en: 'Mobile Client' } },
      { value: 'GPT API', label: { vi: 'AI Nhận diện thực phẩm', en: 'AI Food Recognition' } },
      { value: 'BA + Dev', label: { vi: 'Phân tích & Lập trình', en: 'Analysis & Coding' } },
    ],
    tools: ['Flutter', 'Dart', 'OpenAI GPT API', 'Figma', 'Product Strategy', 'Glycemic Index DB'],
    baProcessSteps: [
      {
        phase: { vi: 'Bước 01 · Empathy', en: 'Step 01 · Discovery' },
        title: { vi: 'Định vị bài toán Chỉ số GI', en: 'Define GI Tracking Friction' },
        detail: {
          vi: 'Xác định rào cản nhập liệu thủ công khiến người dùng bỏ app sau 1 tuần; chuyển sang tương tác 1-chạm bằng camera.',
          en: 'Identified manual food-entry fatigue and pivoted the core loop to a 1-tap camera scan.',
        },
        artifact: 'Persona & Value Proposition',
      },
      {
        phase: { vi: 'Bước 02 · Figma UX', en: 'Step 02 · Figma UX' },
        title: { vi: 'Thiết kế luồng quét & cảnh báo', en: 'Design Scan & GI Alert Flow' },
        detail: {
          vi: 'Thiết kế trực quan thang màu GI (Xanh – Vàng – Đỏ) và thẻ gợi ý khẩu phần dễ hiểu cho cả người lớn tuổi.',
          en: 'Designed accessible traffic-light GI gauges (Green/Amber/Red) and concise portion tips.',
        },
        artifact: 'Figma Interactive Prototype',
      },
      {
        phase: { vi: 'Bước 03 · Build AI', en: 'Step 03 · Flutter + GPT' },
        title: { vi: 'Lập trình Flutter + GPT API', en: 'Flutter & GPT Vision Pipeline' },
        detail: {
          vi: 'Tự xây dựng app Flutter gọi GPT API nhận diện thành phần bữa ăn, chuẩn hóa JSON trả về chỉ số GI & khuyến nghị.',
          en: 'Built the Flutter app calling GPT API with structured JSON outputs for food items, GI scores, and advice.',
        },
        artifact: 'Flutter Mobile App & Prompt Engine',
      },
      {
        phase: { vi: 'Bước 04 · Pitching', en: 'Step 04 · Investment' },
        title: { vi: 'Nhận đầu tư 50 Triệu VNĐ', en: 'Secured 50M VND Seed Funding' },
        detail: {
          vi: 'Thuyết trình demo sản phẩm chạy thật và mô hình mở rộng trước hội đồng Trường Đại học FPT.',
          en: 'Presented live product demo and growth roadmap to FPT University investment committee.',
        },
        artifact: '50M VND Grant & Validation',
      },
    ],
  },
  {
    id: 'sap-transport-checking',
    slug: 'sap-transport-checking',
    category: 'sap',
    roles: ['all', 'erp', 'sap'],
    visualKind: 'sap-gate',
    featured: true,
    title: {
      vi: 'Transport Checking System & SAP S/4HANA Configuration',
      en: 'Transport Checking System & SAP S/4HANA Configuration',
    },
    subtitle: {
      vi: 'Thực tập SAP ERP tại FPT Software (08/2024 – 01/2025) & Xây dựng hệ thống quản lý vòng đời Transport Request (09/2024 – 12/2024)',
      en: 'SAP ERP Internship at FPT Software (Aug 2024 – Jan 2025) & SAP Transport Request Lifecycle System (Sep 2024 – Dec 2024)',
    },
    organization: {
      vi: 'FPT Software · SAP ERP & ABAP',
      en: 'FPT Software · SAP ERP & ABAP',
    },
    timeframe: { vi: '08/2024 – 01/2025', en: 'Aug 2024 – Jan 2025' },
    role: {
      vi: 'Business Analyst / SAP ERP & ABAP Intern',
      en: 'Business Analyst / SAP ERP & ABAP Intern',
    },
    badge: { vi: 'FPT Software · SAP ERP', en: 'FPT Software · SAP ERP' },
    badgeTone: 'blue',
    keyHighlight: {
      vi: 'Điểm sáng: Nền tảng SAP bài bản tại FPT Software — viết trọn bộ BRD/SRS/FS/TS và triển khai Quality Gate (ATC/SCI) trên SAP DEV Client 302.',
      en: 'Key Impact: Rigorous SAP training at FPT Software — authored full BRD/SRS/FS/TS specs and shipped ATC/SCI Quality Gate on SAP DEV Client 302.',
    },
    shortSummary: {
      vi: 'Thực tập SAP S/4HANA (MM, SD, FI/CO, trọng tâm ABAP) tại FPT Software; viết BRD/SRS/FS/TS và hoàn thiện Transport Checking System trên SAP DEV Client 302.',
      en: 'SAP S/4HANA internship (MM, SD, FI/CO, ABAP focus) at FPT Software; authored BRD/SRS/FS/TS and built Transport Checking System on SAP DEV Client 302.',
    },
    summary: {
      vi: 'Trong kỳ thực tập tại FPT Software (08/2024 – 01/2025), tôi tiếp cận các phân hệ SAP phổ thông (MM, SD, FI/CO, PP, S/4HANA) với trọng tâm thực hành ABAP: tạo Master Data, thao tác quy trình mua bán & xuất nhập kho và viết tài liệu FS/TS. Điểm nhấn là dự án Transport Checking System (09/2024 – 12/2024) số hóa quy trình kiểm soát chất lượng và đẩy Transport Request (TR) trên SAP DEV Client 302.',
      en: 'During my SAP ERP internship at FPT Software (Aug 2024 – Jan 2025), I trained across MM, SD, FI/CO, and PP on S/4HANA with a primary focus on ABAP—configuring Master Data, executing procurement/inventory flows, and authoring FS/TS specs. Highlight project (Sep–Dec 2024): Transport Checking System on SAP DEV Client 302 automating TR lifecycle & ABAP quality gates.',
    },
    problem: {
      vi: 'Quy trình đẩy chương trình giữa các môi trường SAP (DEV → QAS → PRD) tại doanh nghiệp gặp nhiều bất cập: kiểm tra Naming Convention hoàn toàn thủ công, chạy công cụ kiểm tra code ATC/SCI rời rạc và khó truy vết lịch sử lỗi (Issue) gắn với từng Transport Request.',
      en: 'Moving ABAP transports across SAP landscapes (DEV → QAS → PRD) suffered from manual Naming Convention checks, disconnected ATC/SCI code inspections, and poor traceability between issues and Transport Requests.',
    },
    approach: [
      {
        vi: 'Tìm hiểu quy trình nghiệp vụ module MM, SD, FI/CO trên SAP S/4HANA; thực hành tạo Master Data, mua bán hàng hóa và xuất nhập kho trên SAPGUI.',
        en: 'Studied MM, SD, FI/CO workflows on S/4HANA; practiced Master Data creation and procurement/warehouse transactions in SAPGUI.',
      },
      {
        vi: 'Mô hình hóa workflow & Use Case cho 5 nhóm người dùng trong Transport Checking System; thiết lập Business Rules cho TR Lifecycle, Issue Lifecycle, Quality Gate và phân quyền.',
        en: 'Modeled workflows & use cases for 5 actor groups in Transport Checking System; defined Business Rules for TR/Issue lifecycles, Quality Gates, and RBAC.',
      },
      {
        vi: 'Biên soạn trọn bộ tài liệu chuẩn SAP: Business Requirement Document (BRD), Software Requirement Specification (SRS), Function Specification (FS) và Technical Specification (TS).',
        en: 'Authored complete SAP enterprise documentation: BRD, SRS, Function Specification (FS), and Technical Specification (TS).',
      },
      {
        vi: 'Phối hợp đội phát triển thiết kế CSDL & kết nối API trong SAPGUI, tích hợp tự động kiểm tra ATC/SCI/Naming Convention, Dashboard quản lý, SendGrid và ChatGPT trên SAP DEV Client 302.',
        en: 'Partnered with developers on SAPGUI DB/API architecture integrating automated ATC/SCI/Naming checks, management dashboards, SendGrid, and ChatGPT on SAP DEV Client 302.',
      },
    ],
    deliverables: [
      { vi: 'Bộ 4 tài liệu chuẩn: BRD, SRS, Function Specification (FS) & Technical Specification (TS)', en: '4 Enterprise Specs: BRD, SRS, Function Specification (FS) & Technical Specification (TS)' },
      { vi: 'Hệ thống Transport Checking System chạy trên môi trường SAP DEV Client 302', en: 'Working Transport Checking System on SAP DEV Client 302' },
      { vi: 'Bộ quy tắc Quality Gate (ATC/SCI + Naming Convention) & Ma trận phân quyền 5 vai trò', en: 'ATC/SCI + Naming Convention Quality Gate Rules & 5-Role RBAC Matrix' },
    ],
    outcomes: [
      {
        vi: 'Hợp nhất quản lý Transport Request theo Project, kiểm tra chất lượng code tự động, theo dõi Issue và gửi cảnh báo qua SendGrid/ChatGPT trong một nền tảng SAP duy nhất.',
        en: 'Unified project-level TR management, automated ATC/SCI quality gating, issue tracking, and SendGrid/ChatGPT notifications inside one SAP platform.',
      },
      {
        vi: 'Hình thành nền tảng tư duy chuẩn mực về ERP, cấu trúc bảng SAP và quy trình viết FS/TS chuyên nghiệp.',
        en: 'Built rock-solid ERP process discipline, SAP data-model fluency, and enterprise FS/TS authoring rigor.',
      },
    ],
    metrics: [
      { value: 'Client 302', label: { vi: 'SAP DEV Environment', en: 'SAP DEV Environment' } },
      { value: '5 Roles', label: { vi: 'Workflow & Phân quyền', en: 'Workflow & RBAC' } },
      { value: '4 Specs', label: { vi: 'BRD · SRS · FS · TS', en: 'BRD · SRS · FS · TS' } },
      { value: 'ATC/SCI', label: { vi: 'Quality Gate tự động', en: 'Automated Quality Gate' } },
    ],
    tools: ['SAP S/4HANA', 'SAPGUI', 'ABAP', 'MM / SD / FI-CO', 'BRD / SRS / FS / TS', 'Draw.io', 'SendGrid / ChatGPT'],
    baProcessSteps: [
      {
        phase: { vi: 'Bước 01 · SAP ERP', en: 'Step 01 · SAP ERP' },
        title: { vi: 'Vận hành S/4HANA & Master Data', en: 'S/4HANA Ops & Master Data' },
        detail: {
          vi: 'Tìm hiểu quy trình mua bán/kho MM, SD, FI/CO và thực hành tạo Master Data trên S/4HANA từ tháng 08/2024.',
          en: 'Learned MM, SD, FI/CO flows and created Master Data transactions on S/4HANA starting Aug 2024.',
        },
        artifact: 'SAP S/4HANA Operations',
      },
      {
        phase: { vi: 'Bước 02 · Business Rules', en: 'Step 02 · Business Rules' },
        title: { vi: 'Vòng đời TR & Quality Gate', en: 'TR Lifecycle & Quality Gate' },
        detail: {
          vi: 'Phát hiện lỗi kiểm tra Naming thủ công & ATC rời rạc; xây dựng vòng đời TR, Issue và ma trận phân quyền 5 nhóm tác nhân.',
          en: 'Diagnosed manual Naming/ATC bottlenecks and modeled TR/Issue lifecycles plus 5-role RBAC rules.',
        },
        artifact: 'BRD & Business Rules',
      },
      {
        phase: { vi: 'Bước 03 · FS & TS', en: 'Step 03 · FS & TS' },
        title: { vi: 'Đặc tả màn hình & API SAPGUI', en: 'SRS, FS & TS Specifications' },
        detail: {
          vi: 'Viết SRS, thiết kế màn hình Figma và chi tiết hóa cấu trúc bảng/API trong FS & TS cho lập trình viên ABAP.',
          en: 'Authored SRS, Figma UI specs, and field/table-level FS & TS documents for ABAP implementation.',
        },
        artifact: 'SRS / FS / TS Docs',
      },
      {
        phase: { vi: 'Bước 04 · DEV Client 302', en: 'Step 04 · DEV Client 302' },
        title: { vi: 'Tích hợp ATC/SCI, SendGrid & AI', en: 'ATC/SCI, SendGrid & AI Live' },
        detail: {
          vi: 'Hoàn thiện hệ thống kiểm soát chất lượng TR & Dashboard truy vết trên SAP DEV Client 302 (09/2024 – 12/2024).',
          en: 'Delivered integrated TR quality checking and traceability dashboard on SAP DEV Client 302 (Sep–Dec 2024).',
        },
        artifact: 'SAP Client 302 System',
      },
    ],
  },
  {
    id: 'inox-b2b-operations',
    slug: 'inox-b2b-operations',
    category: 'consulting',
    roles: ['all', 'erp'],
    visualKind: 'inox-erp',
    featured: true,
    title: {
      vi: 'Giải pháp Web Vận hành & Thu chi Hộ kinh doanh Gia công Inox B2B',
      en: 'Zero-Jargon B2B Operations & Cashflow Solution Proposal — Stainless Steel Supplier',
    },
    subtitle: {
      vi: 'Khảo sát nghiệp vụ & Đề xuất giải pháp số hóa chuỗi Nguồn cung → Gia công → Đại lý → Thu chi cho chủ hộ kinh doanh',
      en: 'Business Discovery & Solution Proposal simplifying Supply → Fabrication → Dealer Sales → Accounting for non-tech owners',
    },
    organization: {
      vi: 'Tư vấn Giải pháp Độc lập · Lĩnh vực Gia công & Phân phối Inox',
      en: 'Independent Solution Consulting · Industrial Stainless Steel B2B',
    },
    timeframe: { vi: '2026 · Đã đề xuất giải pháp', en: '2026 · Solution Proposal Delivered' },
    role: {
      vi: 'Business Analyst & Digital Solution Consultant',
      en: 'Business Analyst & Digital Solution Consultant',
    },
    badge: { vi: 'Solution Proposal · B2B', en: 'Solution Proposal · B2B' },
    badgeTone: 'amber',
    keyHighlight: {
      vi: 'Điểm sáng: Chuyển hóa nghiệp vụ kế toán & chuỗi cung ứng Inox phức tạp thành giải pháp Web “Zero-Jargon” 4 bước cho chủ hộ kinh doanh.',
      en: 'Key Impact: Distilled complex steel fabrication & accounting rules into a 4-step “Zero-Jargon” Web Operations proposal for non-tech owners.',
    },
    shortSummary: {
      vi: 'Khảo sát chuỗi Nguồn cung → Gia công → Đại lý và đề xuất hệ thống Web Thu chi – Công nợ tối giản (“Zero-Jargon”) cho chủ hộ kinh doanh Inox.',
      en: 'Mapped Supply → Fabrication → Dealer flows and proposed a simplified “Zero-Jargon” cashbook & debt operations web system for stainless steel B2B.',
    },
    summary: {
      vi: 'Thực hiện khảo sát thực tế cho hộ kinh doanh chuỗi cung ứng Inox (nhập vật tư Inox từ nguồn cung → gia công thành phẩm → phân phối sỉ cho các đại lý). Đề xuất kiến trúc Web quản trị thu chi kế toán & vận hành theo triết lý “Zero-Jargon”: đơn giản hóa tối đa thuật ngữ kế toán/pháp lý/công nghệ để chủ hộ sử dụng trơn tru ngay lập tức.',
      en: 'Conducted business discovery for a stainless steel fabrication & distribution business (Raw Supply → Fabrication → Dealer Wholesale). Delivered a “Zero-Jargon” Web Operations & Cashflow Solution Proposal that hides complex accounting & tax terminology behind 4 intuitive daily actions so non-technical owners can run their business smoothly.',
    },
    problem: {
      vi: 'Chủ hộ kinh doanh kiểm soát thủ công dòng hàng qua 3 khâu (nhập Inox nguồn cung, gia công thành phẩm, giao sỉ đại lý) nên thu chi, công nợ và lãi/lỗ thực tế bị chồng chéo. Các phần mềm kế toán truyền thống lại quá nặng về thuật ngữ chuyên môn (Nợ/Có, kết chuyển, hóa đơn thuế) khiến chủ hộ — vốn không rành kế toán, luật pháp hay công nghệ — rất ngại dùng.',
      en: 'Managing raw steel intake, fabrication batches, and dealer receivables manually led to blurred cashflow and profit visibility. Traditional accounting ERPs overwhelmed the owner with unfamiliar bookkeeping, tax, and technical jargon.',
    },
    approach: [
      {
        vi: 'Khảo sát sâu luồng tiền và luồng hàng thực tế từ lúc nhập cuộn/tấm Inox từ nhà cung cấp, xuất gia công đến lúc xuất bán và thu tiền đại lý.',
        en: 'Mapped end-to-end physical & financial flows across raw supplier intake, fabrication orders, and B2B dealer billing.',
      },
      {
        vi: 'Thiết kế nguyên tắc “Zero-Jargon Operations”: chuyển hóa định khoản kế toán phức tạp thành 4 màn hình ngôn ngữ đời thường (*Nhập hàng*, *Gia công*, *Giao Đại lý*, *Sổ Thu – Chi*).',
        en: 'Applied “Zero-Jargon Operations”: translating double-entry accounting into 4 everyday workflows (*Stock In*, *Fabrication*, *Dealer Dispatch*, *Cashbook*).',
      },
      {
        vi: 'Đề xuất cơ chế tự động ghi nhận công nợ phải trả (Nhà cung cấp), công nợ phải thu (Đại lý) và dòng tiền thực thu/chi theo từng kỳ.',
        en: 'Proposed automated supplier payables, dealer receivables, and net cashflow summaries triggered directly from operational receipts.',
      },
      {
        vi: 'Đề xuất lộ trình Web thân thiện trên cả điện thoại và máy tính, giảm thiểu số trường bắt buộc và chuẩn hóa sẵn bảng kê phục vụ kê khai hộ kinh doanh khi cần.',
        en: 'Proposed a mobile-first responsive web roadmap with minimal required inputs and pre-formatted ledger exports for household business compliance.',
      },
    ],
    deliverables: [
      { vi: 'Bản Phân tích Hiện trạng & Nỗi đau vận hành Hộ kinh doanh Inox B2B', en: 'As-Is Operational & Accounting Pain-Point Analysis' },
      { vi: 'Đề xuất Kiến trúc Giải pháp Web “Zero-Jargon” 4 luồng nghiệp vụ tinh gọn', en: '“Zero-Jargon” 4-Flow Web Operations & Cashflow Proposal' },
      { vi: 'Sơ đồ luồng Thu chi – Công nợ – Giá vốn gia công đề xuất cho khách hàng', en: 'Proposed Cashflow, Debt & Fabrication Costing Workflow Blueprint' },
    ],
    outcomes: [
      {
        vi: 'Cung cấp cho chủ hộ bức tranh giải pháp rõ ràng, tháo gỡ rào cản tâm lý sợ phần mềm kế toán phức tạp và định hình đúng phạm vi cần làm trước khi đầu tư code.',
        en: 'Gave the business owner a crystal-clear, jargon-free digital blueprint, removing fear of complex accounting software before committing engineering budget.',
      },
    ],
    metrics: [
      { value: '4 Luồng', label: { vi: 'Thao tác tối giản', en: 'Core Everyday Flows' } },
      { value: '3 Khâu', label: { vi: 'Cung → Gia công → Đại lý', en: 'Supply → Fab → Dealers' } },
      { value: '0 Thuật ngữ', label: { vi: 'Kế toán hàn lâm', en: 'Accounting Jargon' } },
      { value: 'Proposal', label: { vi: 'Đã đề xuất giải pháp', en: 'Solution Proposed' } },
    ],
    tools: ['Business Discovery', 'As-Is / To-Be', 'B2B Supply Chain', 'Cashflow Modeling', 'UX Simplification'],
    baProcessSteps: [
      {
        phase: { vi: 'Bước 01 · Khảo sát', en: 'Step 01 · Discovery' },
        title: { vi: 'Chuỗi Nguồn cung – Gia công – Đại lý', en: 'Map Supply → Fab → Dealer Chain' },
        detail: {
          vi: 'Phỏng vấn chủ hộ để nắm quy cách nhập Inox, chi phí gia công và thói quen chốt công nợ gối đầu với đại lý.',
          en: 'Interviewed the owner on raw steel procurement, fabrication overhead, and rolling dealer credit habits.',
        },
        artifact: 'Supply & Cashflow Map',
      },
      {
        phase: { vi: 'Bước 02 · Đơn giản hóa', en: 'Step 02 · UX Simplification' },
        title: { vi: 'Thiết kế trải nghiệm Zero-Jargon', en: 'Design Zero-Jargon Operations' },
        detail: {
          vi: 'Loại bỏ thuật ngữ kế toán/pháp lý khó hiểu khỏi giao diện, thay bằng ngôn ngữ kinh doanh hàng ngày và nút bấm lớn dễ dùng.',
          en: 'Replaced intimidating accounting & tax terms with plain daily trade language and streamlined inputs.',
        },
        artifact: 'Simplified Information Architecture',
      },
      {
        phase: { vi: 'Bước 03 · Tự động hóa', en: 'Step 03 · Cashflow Logic' },
        title: { vi: 'Liên kết Thu chi & Công nợ tự động', en: 'Auto-Link Cashbook & Receivables' },
        detail: {
          vi: 'Mỗi phiếu nhập/xuất tự động sinh bản ghi công nợ và cập nhật sổ Thu – Chi giúp chủ hộ nhìn ngay tiền mặt & lãi ròng.',
          en: 'Every stock/dispatch slip auto-updates payables, dealer receivables, and real-time cashflow.',
        },
        artifact: 'Cashflow & Ledger Logic',
      },
      {
        phase: { vi: 'Bước 04 · Đề xuất', en: 'Step 04 · Proposal' },
        title: { vi: 'Bàn giao Hồ sơ Đề xuất Giải pháp', en: 'Deliver Solution Proposal' },
        detail: {
          vi: 'Trình bày phương án Web tối ưu chi phí triển khai và lộ trình đưa vào vận hành cho hộ kinh doanh.',
          en: 'Delivered a cost-effective web implementation roadmap tailored to household business readiness.',
        },
        artifact: 'B2B Solution Proposal',
      },
    ],
  },
  {
    id: 'evnict-integration',
    slug: 'evnict-integration',
    category: 'gov',
    roles: ['all', 'gov', 'erp', 'sap'],
    visualKind: 'evn-sync',
    featured: false,
    title: {
      vi: 'Hệ thống Cấu hình Động Tích hợp Dữ liệu — EVNICT',
      en: 'Dynamic Data Integration Configuration Platform — EVNICT',
    },
    subtitle: {
      vi: 'Tự động hóa đồng bộ luồng dữ liệu hai chiều giữa ServiceDesk Plus và Azure DevOps · Bàn giao trọn bộ 5 tài liệu chuẩn EVN',
      en: 'Automated bi-directional sync between ServiceDesk Plus and Azure DevOps · Delivered 5 official EVN technical & user documents',
    },
    organization: {
      vi: 'Công ty CP FINT · Khách hàng: EVNICT',
      en: 'FINT JSC · Client: EVNICT',
    },
    timeframe: { vi: '05/2026 – 09/2026', en: 'May 2026 – Sep 2026' },
    role: {
      vi: 'Business Analyst (As-Is/To-Be, Integration Logic, UI & 5 Deliverables)',
      en: 'Business Analyst (As-Is/To-Be, Integration Logic, UI & 5 Deliverables)',
    },
    badge: { vi: '5 Tài liệu bàn giao · EVN', en: '5 Official Docs · EVN' },
    badgeTone: 'violet',
    keyHighlight: {
      vi: 'Điểm sáng: Tự động hóa đồng bộ 2 chiều ServiceDesk Plus ↔ Azure DevOps và trực tiếp hoàn thiện bàn giao trọn bộ 5 tài liệu nghiệm thu cho EVN.',
      en: 'Key Impact: Automated 2-way ServiceDesk Plus ↔ Azure DevOps synchronization and delivered all 5 official EVN acceptance documents.',
    },
    shortSummary: {
      vi: 'Thiết kế cấu hình động tích hợp ServiceDesk Plus ↔ Azure DevOps và trực tiếp bàn giao đủ 5 tài liệu thiết kế, cài đặt, sử dụng, tích hợp cho EVNICT.',
      en: 'Designed dynamic ServiceDesk Plus ↔ Azure DevOps integration specs and delivered all 5 official design, setup, user, and integration docs for EVNICT.',
    },
    summary: {
      vi: 'Xây dựng hệ thống cấu hình động tích hợp dữ liệu giữa ServiceDesk Plus và Azure DevOps cho EVNICT. Giải quyết 4 điểm bất cập quy trình thủ công, thiết kế luồng đồng bộ tự động, phối hợp chặt chẽ cùng Dev kiểm thử logic đồng bộ và trực tiếp hoàn thiện bàn giao trọn bộ 5 tài liệu nghiệm thu cho EVN.',
      en: 'Architected the business requirements and dynamic mapping configuration bridging ServiceDesk Plus and Azure DevOps for EVNICT. Resolved 4 manual operational bottlenecks, defined automated sync state transitions, verified sync logic with developers, and delivered all 5 official EVN handoff documents.',
    },
    problem: {
      vi: 'Quy trình As-Is chuyển tiếp ticket xử lý sự cố/yêu cầu giữa ServiceDesk Plus và Azure DevOps phải nhập tay nhiều bước, gây 4 điểm bất cập lớn: tốn công xử lý thủ công, dễ thiếu/sót dữ liệu, kéo dài thời gian xử lý và khó theo dõi trạng thái liên thông.',
      en: 'The As-Is workflow between ServiceDesk Plus and Azure DevOps relied on manual ticket handoffs, causing 4 critical pain points: manual overhead, missing fields, slow turnaround, and poor cross-system status visibility.',
    },
    approach: [
      {
        vi: 'Phân tích quy trình As-Is và làm rõ 4 điểm nghẽn dữ liệu/trạng thái với khách hàng EVNICT.',
        en: 'Analyzed As-Is ticket handoffs and isolated 4 data/status bottlenecks with EVNICT stakeholders.',
      },
      {
        vi: 'Thống nhất quy trình To-Be đồng bộ tự động, chuẩn hóa quy tắc mapping trường cấu hình động và chuyển đổi trạng thái.',
        en: 'Defined and signed off the To-Be automated sync workflow, dynamic field mapping rules, and status transitions.',
      },
      {
        vi: 'Thiết kế chức năng, màn hình cấu hình trên Figma/Draw.io, phối hợp Dev làm rõ logic đồng bộ & kiểm tra trực tiếp trên SQL Server / Azure DevOps.',
        en: 'Designed configuration screens in Figma/Draw.io, aligned sync logic with engineers, and verified payloads with SQL Server & Azure DevOps.',
      },
      {
        vi: 'Trực tiếp biên soạn và bàn giao đủ 5 tài liệu chuẩn cho EVN: Thiết kế tổng thể, Thiết kế chi tiết, Hướng dẫn cài đặt, Hướng dẫn sử dụng và Hướng dẫn tích hợp.',
        en: 'Authored and handed over all 5 official EVN deliverables: High-Level Design, Detailed Design, Installation Guide, User Manual, and Integration Guide.',
      },
    ],
    deliverables: [
      { vi: 'Tài liệu Thiết kế Tổng thể & Tài liệu Thiết kế Chi tiết', en: 'High-Level Design & Detailed Design Specifications' },
      { vi: 'Tài liệu Hướng dẫn Cài đặt & Hướng dẫn Sử dụng', en: 'Installation Guide & End-User Manual' },
      { vi: 'Tài liệu Hướng dẫn Tích hợp kỹ thuật ServiceDesk Plus ↔ Azure DevOps', en: 'Technical Integration Guide (ServiceDesk Plus ↔ Azure DevOps)' },
    ],
    outcomes: [
      {
        vi: 'Tự động hóa luồng đồng bộ dữ liệu hai chiều, loại bỏ thao tác nhập tay lặp lại và giúp theo dõi minh bạch trạng thái xử lý giữa vận hành và phát triển.',
        en: 'Automated bi-directional data synchronization, eliminating manual ticket copying and providing real-time status visibility.',
      },
    ],
    metrics: [
      { value: '5 Docs', label: { vi: 'Bàn giao chuẩn EVN', en: 'EVN Deliverables' } },
      { value: '4 Pain', label: { vi: 'Điểm nghẽn As-Is giải quyết', en: 'As-Is Gaps Solved' } },
      { value: '2-Way', label: { vi: 'ServiceDesk ↔ DevOps', en: 'ServiceDesk ↔ DevOps' } },
      { value: '5 Tháng', label: { vi: '05/2026 – 09/2026', en: 'May – Sep 2026' } },
    ],
    tools: ['Draw.io', 'Figma', 'SQL Server', 'Azure DevOps', 'ServiceDesk Plus', 'MS Office'],
    baProcessSteps: [
      {
        phase: { vi: 'Bước 01 · As-Is', en: 'Step 01 · As-Is' },
        title: { vi: 'Phát hiện 4 bất cập thủ công', en: 'Identify 4 Manual Bottlenecks' },
        detail: {
          vi: 'Chỉ rõ nguyên nhân thiếu sót dữ liệu, trễ tiến độ và đứt gãy trạng thái giữa hai hệ thống.',
          en: 'Pinpointed causes of manual effort, missing fields, long lead times, and opaque ticket status.',
        },
        artifact: 'As-Is Gap Report',
      },
      {
        phase: { vi: 'Bước 02 · To-Be', en: 'Step 02 · To-Be' },
        title: { vi: 'Chuẩn hóa luồng đồng bộ động', en: 'Dynamic Sync To-Be Flow' },
        detail: {
          vi: 'Thống nhất quy tắc ánh xạ trường dữ liệu động và ma trận trạng thái với khách hàng EVN.',
          en: 'Signed off dynamic field-mapping engine rules and status synchronization matrix with EVN.',
        },
        artifact: 'To-Be Sync Rules',
      },
      {
        phase: { vi: 'Bước 03 · Build & QA', en: 'Step 03 · Build & QA' },
        title: { vi: 'Thiết kế màn hình & Kiểm thử Dev', en: 'UI Design & Dev Verification' },
        detail: {
          vi: 'Thiết kế Figma, kiểm tra logic sync trên SQL Server & Azure DevOps cùng đội ngũ kỹ thuật.',
          en: 'Designed Figma configuration screens and validated sync logic with Dev across SQL Server & Azure DevOps.',
        },
        artifact: 'Figma UI & Sync QA',
      },
      {
        phase: { vi: 'Bước 04 · Bàn giao', en: 'Step 04 · Handover' },
        title: { vi: 'Hoàn thiện 5 Tài liệu chuẩn EVN', en: '5 Official EVN Documents' },
        detail: {
          vi: 'Bàn giao trọn bộ 5 tài liệu tổng thể, chi tiết, cài đặt, sử dụng và tích hợp đúng tiến độ.',
          en: 'Delivered all 5 design, installation, user, and integration documents on schedule.',
        },
        artifact: '5 EVN Acceptance Docs',
      },
    ],
  },
  {
    id: 'odoo-internal-erp',
    slug: 'odoo-internal-erp',
    category: 'sap',
    roles: ['all', 'erp', 'sap'],
    visualKind: 'sap-gate',
    featured: true,
    title: {
      vi: 'Hệ thống ERP Nội bộ Doanh nghiệp (Odoo — 4 Modules)',
      en: 'Internal Corporate ERP System (Odoo — 4 Core Modules)',
    },
    subtitle: {
      vi: 'Số hóa & tự động hóa 4 phân hệ lõi: Nhân sự, Tuyển dụng, Tài sản và Nghỉ phép trên nền tảng Odoo ERP',
      en: 'Digitized & automated 4 core ERP modules: HR, Recruitment, Asset Management, and Leave on Odoo',
    },
    organization: {
      vi: 'Công ty Cổ phần FINT',
      en: 'FINT JSC',
    },
    timeframe: { vi: '12/2025 – 02/2026', en: 'Dec 2025 – Feb 2026' },
    role: {
      vi: 'Business Analyst (Process Automation, Sitemap, RBAC & Detailed Design)',
      en: 'Business Analyst (Process Automation, Sitemap, RBAC & Detailed Design)',
    },
    badge: { vi: 'ERP Nội bộ · 4 Modules', en: 'Internal ERP · 4 Modules' },
    badgeTone: 'blue',
    keyHighlight: {
      vi: 'Điểm sáng: Thiết kế trọn bộ 4 module ERP (Nhân sự, Tuyển dụng, Tài sản, Nghỉ phép) được thông qua và đưa vào vận hành thực tế.',
      en: 'Key Impact: Designed 4 end-to-end Odoo ERP modules (HR, Recruitment, Assets, Leave) approved and deployed into internal production.',
    },
    shortSummary: {
      vi: 'Khảo sát quy trình, đề xuất tự động hóa Tuyển dụng & Nghỉ phép, hoàn thiện Sitemap, Ma trận phân quyền và Thiết kế chi tiết 4 module ERP trên Odoo.',
      en: 'Audited workflows, proposed automated Recruitment & Leave pipelines, and delivered Sitemap, RBAC Matrix, and Detailed Design for 4 Odoo ERP modules.',
    },
    summary: {
      vi: 'Tham gia thiết kế hệ thống ERP nội bộ trên nền tảng Odoo nhằm số hóa và quản lý tập trung các quy trình vận hành doanh nghiệp (Nhân sự, Tuyển dụng, Tài sản, Nghỉ phép). Đề xuất tự động hóa luồng Tuyển dụng và Nghỉ phép được công ty thống nhất triển khai đưa vào sử dụng.',
      en: 'Designed the internal Odoo ERP platform centralizing HR, Recruitment, Asset Management, and Leave workflows. Proposed automation for Recruitment and Leave pipelines that was approved and launched into daily company use.',
    },
    problem: {
      vi: 'Quy trình tuyển dụng, duyệt nghỉ phép, quản lý hồ sơ nhân sự và cấp phát tài sản trước đây vận hành thủ công rời rạc, thiếu tập trung dữ liệu và khó phân quyền theo vai trò.',
      en: 'Recruitment, leave approvals, employee records, and asset tracking previously ran on disconnected manual steps with weak role-based access control.',
    },
    approach: [
      {
        vi: 'Khảo sát hiện trạng quy trình tuyển dụng, nghỉ phép, nhân sự và quản lý tài sản tại doanh nghiệp.',
        en: 'Conducted As-Is workflow audits across recruitment, leave, HR records, and asset management.',
      },
      {
        vi: 'Đề xuất phương án tự động hóa luồng Tuyển dụng & Nghỉ phép, đồng thời số hóa quy trình Nhân sự & Tài sản.',
        en: 'Proposed automated Recruitment & Leave approval pipelines alongside digitized HR & Asset lifecycles.',
      },
      {
        vi: 'Hoàn thiện Sitemap toàn hệ thống, Ma trận phân quyền RBAC và Tài liệu thiết kế chi tiết trên Figma & SQL Server.',
        en: 'Delivered full system Sitemap, RBAC Matrix, and Detailed Design specs aligned with Figma & SQL Server.',
      },
    ],
    deliverables: [
      { vi: 'Sitemap hệ thống ERP 4 phân hệ & Ma trận phân quyền RBAC', en: '4-Module ERP Sitemap & RBAC Permission Matrix' },
      { vi: 'Tài liệu Thiết kế chi tiết & Giao diện mẫu trên Figma', en: 'Detailed Design Specs & Figma UI Prototypes' },
    ],
    outcomes: [
      {
        vi: 'Bộ tài liệu thiết kế được thông qua hoàn toàn, phát triển và đưa vào sử dụng thực tế trong doanh nghiệp.',
        en: 'Design specs approved, built, and rolled out into daily corporate operations.',
      },
    ],
    metrics: [
      { value: '4 Modules', label: { vi: 'HR · Tuyển · TS · Phép', en: 'HR · Recruit · Asset · Leave' } },
      { value: 'Odoo', label: { vi: 'Nền tảng ERP', en: 'ERP Platform' } },
      { value: 'RBAC', label: { vi: 'Ma trận phân quyền', en: 'Permission Matrix' } },
      { value: 'Live Use', label: { vi: 'Đưa vào vận hành', en: 'Deployed in Production' } },
    ],
    tools: ['Odoo ERP', 'Figma', 'SQL Server', 'Sitemap & RBAC', 'MS Office'],
    baProcessSteps: [
      {
        phase: { vi: 'Bước 01 · Khảo sát', en: 'Step 01 · Discovery' },
        title: { vi: 'Nghiên cứu 4 luồng vận hành cũ', en: 'Audit 4 Legacy Workflows' },
        detail: {
          vi: 'Phỏng vấn nội bộ để thu thập quy trình Nhân sự, Tuyển dụng, Tài sản và Nghỉ phép hiện hữu.',
          en: 'Mapped existing internal HR, Recruitment, Asset, and Leave processes.',
        },
        artifact: 'As-Is ERP Process Map',
      },
      {
        phase: { vi: 'Bước 02 · Tối ưu', en: 'Step 02 · Automation' },
        title: { vi: 'Đề xuất tự động hóa quy trình', en: 'Propose Automated Pipelines' },
        detail: {
          vi: 'Thiết kế luồng duyệt tự động cho Tuyển dụng và Nghỉ phép thay thế thao tác thủ công.',
          en: 'Designed automated approval flows for Recruitment and Leave requests.',
        },
        artifact: 'To-Be ERP Proposal',
      },
      {
        phase: { vi: 'Bước 03 · Kiến trúc', en: 'Step 03 · Architecture' },
        title: { vi: 'Sitemap & Ma trận phân quyền', en: 'Sitemap & RBAC Matrix' },
        detail: {
          vi: 'Xây dựng cấu trúc menu, luồng màn hình trên Figma và ma trận quyền theo từng phòng/vai trò.',
          en: 'Defined full module Sitemap, Figma wireframes, and role-based access rules.',
        },
        artifact: 'Sitemap & RBAC Matrix',
      },
      {
        phase: { vi: 'Bước 04 · Bàn giao', en: 'Step 04 · Delivery' },
        title: { vi: 'Thiết kế chi tiết & Đưa vào dùng', en: 'Detailed Design & Rollout' },
        detail: {
          vi: 'Hoàn thiện tài liệu thiết kế chi tiết cho đội phát triển và nghiệm thu đưa vào sử dụng.',
          en: 'Finalized detailed specs for engineering and supported internal rollout.',
        },
        artifact: 'Detailed ERP Design',
      },
    ],
  },
];

export const ADDITIONAL_EXPERIENCES: AdditionalExperience[] = [
  {
    id: 'messir-neo-aviation',
    roles: ['all', 'gov'],
    title: {
      vi: 'Hệ thống Khí tượng Hàng không (MESSIR-NEO)',
      en: 'Aviation Meteorology System (MESSIR-NEO)',
    },
    organization: 'FINT JSC · Khối Chính phủ / Hàng không',
    timeframe: '02/2026 – 04/2026',
    summary: {
      vi: 'Nghiên cứu nghiệp vụ quản lý dữ liệu và dự báo khí tượng hàng không cho sân bay và đường bay trên bản đồ số.',
      en: 'Analyzed aviation weather forecasting workflows for airports and flight routes on interactive geospatial maps.',
    },
    bullets: [
      {
        vi: 'Phân tích nghiệp vụ dự báo chuyên ngành của 2 phân hệ lõi AERO và OBS trong hệ thống MESSIR-NEO.',
        en: 'Studied domain forecasting logic across the AERO and OBS core aviation meteorology modules.',
      },
      {
        vi: 'Thực hiện kiểm thử hệ thống và biên soạn tài liệu Hướng dẫn sử dụng chi tiết cho phân hệ MAP và FLIGHT FOLDER.',
        en: 'Executed system testing and authored official User Manuals for MAP and FLIGHT FOLDER menus.',
      },
    ],
    tools: ['Aviation Domain (AERO/OBS)', 'GIS Map / Flight Folder', 'System Testing', 'User Manual'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ba-modeling',
    roles: ['all', 'gov', 'erp', 'sap'],
    icon: 'layers',
    title: { vi: 'Business Analysis & Mô hình hóa', en: 'Business Analysis & Modeling' },
    subtitle: {
      vi: 'Phân tích, chuẩn hóa quy trình và tài liệu hóa đặc tả',
      en: 'Elicitation, process architecture & specification authoring',
    },
    items: [
      { name: 'URD / BRD / SRS', detail: { vi: 'Viết đặc tả nghiệp vụ & phần mềm chuẩn mực', en: 'Full-cycle business & functional specs' } },
      { name: 'FS & TS (SAP/Web)', detail: { vi: 'Đặc tả chức năng & kỹ thuật chi tiết cho Dev', en: 'Functional & Technical specs for Dev' } },
      { name: 'BPMN 2.0 & UML', detail: { vi: 'Workflow, Use Case, Activity, State Diagram', en: 'Workflow, Use Case, Activity & State Diagrams' } },
      { name: 'Gap & As-Is / To-Be', detail: { vi: 'Tối ưu hóa luồng xử lý & quản trị thay đổi CR', en: 'Process gap analysis & CR management' } },
      { name: 'Figma & Draw.io', detail: { vi: 'Wireframe, Prototype tương tác & Demo khách hàng', en: 'Wireframing, Prototypes & Client Demos' } },
      { name: 'Unit & E2E Testing', detail: { vi: 'Kiểm thử luồng nghiệp vụ, API & nghiệm thu UAT', en: 'Flow unit testing, API checks & UAT' } },
    ],
  },
  {
    id: 'domain',
    roles: ['all', 'gov', 'erp', 'sap'],
    icon: 'database',
    title: { vi: 'Domain & Nghiệp vụ Chuyên sâu', en: 'Domain & Industry Expertise' },
    subtitle: {
      vi: 'Am hiểu luật lệ, quy trình công và bài toán doanh nghiệp',
      en: 'Public sector compliance, ERP & commercial workflows',
    },
    items: [
      { name: 'E-Government & DVC', detail: { vi: 'Quản lý địa bàn, Cấp phép tần số, 312+ biểu mẫu động', en: 'Municipal Gov, Licensing & 312+ dynamic eForms' } },
      { name: 'SAP ERP (S/4HANA)', detail: { vi: 'Module MM, SD, FI/CO, PP & trọng tâm ABAP', en: 'MM, SD, FI/CO, PP modules & ABAP focus' } },
      { name: 'Odoo Internal ERP', detail: { vi: 'Nhân sự, Tuyển dụng, Tài sản & Nghỉ phép', en: 'HR, Recruitment, Assets & Leave flows' } },
      { name: 'E-Commerce & B2B Ops', detail: { vi: 'Bán lẻ đồng hồ cao cấp & Thu chi gia công Inox', en: 'Luxury watch retail & B2B steel cashflow' } },
    ],
  },
  {
    id: 'technical',
    roles: ['all', 'gov', 'erp', 'sap'],
    icon: 'terminal',
    title: { vi: 'Nền tảng Kỹ thuật & AI', en: 'Technical & AI Engineering' },
    subtitle: {
      vi: 'Lợi thế nền tảng lập trình giúp làm việc sát cánh cùng Dev',
      en: 'Hands-on tech stack bridging specs and implementation',
    },
    items: [
      { name: 'Java & Web Stack', detail: { vi: 'Nền tảng OOP, Web backend & Next.js / TypeScript', en: 'Java OOP, Web & Next.js / TypeScript' } },
      { name: 'SQL & Data Modeling', detail: { vi: 'SQL Server, PostgreSQL/Supabase, thiết kế ERD', en: 'SQL Server, PostgreSQL/Supabase & ERD design' } },
      { name: 'JSON Schema & API', detail: { vi: 'Form.io/FormBuilder, hiệu chỉnh payload REST API', en: 'Form.io schemas & REST API contract tuning' } },
      { name: 'Flutter & AI APIs', detail: { vi: 'App di động CURA (GPT API), Smart Paste (Gemini)', en: 'Flutter + GPT API (CURA), Gemini AI workflows' } },
    ],
  },
  {
    id: 'delivery',
    roles: ['all', 'gov', 'erp', 'sap'],
    icon: 'sparkles',
    title: { vi: 'Phương pháp & Kỹ năng Mềm', en: 'Delivery & Stakeholder Skills' },
    subtitle: {
      vi: 'Điều phối dự án, giao tiếp khách hàng và kiểm soát tiến độ',
      en: 'Delivery cadence, stakeholder alignment & communication',
    },
    items: [
      { name: 'Agile / Waterfall', detail: { vi: 'Jira, Redmine, Azure DevOps, Git workflow', en: 'Jira, Redmine, Azure DevOps & Git flow' } },
      { name: 'Client Demo & Pitch', detail: { vi: 'Demo UBND Phường, khách B2B & gọi vốn 50M ĐH FPT', en: 'Gov client demos, B2B proposals & 50M pitch' } },
      { name: 'Technical Docs (VI/EN)', detail: { vi: 'Đọc hiểu tài liệu gốc & biên soạn đặc tả kỹ thuật song ngữ', en: 'Reading technical specs & authoring bilingual documentation' } },
      { name: 'AI-Assisted BA', detail: { vi: 'Tăng tốc rà soát lệch trường, kiểm chéo tài liệu', en: 'AI-accelerated spec auditing & traceability' } },
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'tl-thanhliet',
    roles: ['all', 'gov'],
    period: { vi: '12/2026 – Hiện tại', en: 'Dec 2026 – Present' },
    role: { vi: 'Business Analyst — Dự án UBND Phường Thanh Liệt', en: 'Business Analyst — Thanh Liet Municipal Platform' },
    organization: { vi: 'Công ty Cổ phần FINT', en: 'FINT JSC' },
    location: { vi: 'Khối Chính phủ · Hà Nội', en: 'Public Sector · Hanoi' },
    type: 'work',
    highlight: { vi: '24 URD v0.2 · 210 UC', en: '24 URDs v0.2 · 210 UCs' },
    points: [
      {
        vi: 'Tiếp nhận bàn giao từ Senior BA, tái cấu trúc 228 biểu mẫu khảo sát phân mảnh thành hệ thống tài liệu Thiết kế, 24 URD v0.2 và SRS.',
        en: 'Took over from Senior BA, restructuring 228 fragmented forms into cohesive Design docs, 24 URDs v0.2, and SRS.',
      },
      {
        vi: 'Cùng team thiết kế lại giao diện trực quan, trực tiếp Demo với UBND Phường Thanh Liệt và chuẩn bị Unit Test / End-to-End Functional Test.',
        en: 'Redesigned UI prototypes with the team, led demos with Thanh Liet Ward officials, and prepared Unit & E2E Functional Tests.',
      },
    ],
  },
  {
    id: 'tl-cuctanso',
    roles: ['all', 'gov'],
    period: { vi: '02/2026 – 12/2026', en: 'Feb 2026 – Dec 2026' },
    role: { vi: 'Business Analyst — Dự án Cục Tần số Vô tuyến điện & EVNICT & MESSIR-NEO', en: 'Business Analyst — Radio Frequency Dept, EVNICT & MESSIR-NEO' },
    organization: { vi: 'Công ty Cổ phần FINT', en: 'FINT JSC' },
    location: { vi: 'Khối Chính phủ · Hà Nội', en: 'Public Sector · Hanoi' },
    type: 'work',
    highlight: { vi: '312 eForms · 5 Docs EVN', en: '312 eForms · 5 EVN Docs' },
    points: [
      {
        vi: 'Cục Tần số (đến 03/12/2026): Cấu hình/sửa 312 biểu mẫu động, hiệu chỉnh API biểu mẫu động, đặc tả Mapping Bản khai – Tần số – 16 Giấy phép – Thông báo phí (Cấp quyền, Băng tần, Vệ tinh, Chậm nộp), luồng Sở ngoài nền tảng & Văn thư, đề xuất giải pháp khách hàng và Unit Test luồng.',
        en: 'Radio Frequency Dept (until Dec 3): Configured 312 dynamic eForms, tuned form APIs, authored Declaration–Spectrum–License–Fee Notice specs, off-platform & clerical flows, client proposals & flow unit tests.',
      },
      {
        vi: 'EVNICT (05–09/2026) & MESSIR-NEO (02–04/2026): Bàn giao đủ 5 tài liệu tích hợp ServiceDesk Plus ↔ Azure DevOps cho EVN; phân tích nghiệp vụ AERO/OBS & viết HDSD MAP/FLIGHT FOLDER.',
        en: 'EVNICT (May–Sep 2026) & MESSIR-NEO (Feb–Apr 2026): Delivered 5 integration docs for EVN and analyzed AERO/OBS aviation meteorology workflows.',
      },
    ],
  },
  {
    id: 'tl-odoo',
    roles: ['all', 'erp', 'sap'],
    period: { vi: '12/2025 – 02/2026', en: 'Dec 2025 – Feb 2026' },
    role: { vi: 'Business Analyst — Hệ thống ERP Nội bộ (Odoo)', en: 'Business Analyst — Internal Odoo ERP System' },
    organization: { vi: 'Công ty Cổ phần FINT', en: 'FINT JSC' },
    location: { vi: 'Enterprise ERP · Hà Nội', en: 'Enterprise ERP · Hanoi' },
    type: 'work',
    highlight: { vi: '4 Modules ERP', en: '4 ERP Modules' },
    points: [
      {
        vi: 'Khảo sát, đề xuất tự động hóa và thiết kế 4 module Nhân sự, Tuyển dụng, Tài sản, Nghỉ phép trên Odoo đưa vào sử dụng thực tế.',
        en: 'Designed and launched 4 internal Odoo ERP modules: HR, Recruitment, Asset Management, and Leave.',
      },
    ],
  },
  {
    id: 'tl-consulting',
    roles: ['all', 'erp'],
    period: { vi: '2025 – 2026', en: '2025 – 2026' },
    role: { vi: 'Tư vấn & Xây dựng Web Thương hiệu Độc lập', en: 'Independent Web & Solution Consultant' },
    organization: { vi: 'Anytime Authentic (CSO) & Hộ kinh doanh Inox B2B', en: 'Anytime Authentic (CSO) & Stainless Steel B2B' },
    location: { vi: 'Freelance Consulting', en: 'Freelance Consulting' },
    type: 'startup',
    highlight: { vi: 'Full A–Z Delivery', en: 'Full A–Z Delivery' },
    points: [
      {
        vi: 'Anytime Authentic: Xây dựng từ A–Z Showroom đồng hồ cao cấp (Next.js 15, Supabase, Gemini Smart Paste AI, Tách nền WASM $0, 3D Studio).',
        en: 'Anytime Authentic: Built A–Z luxury watch showroom (Next.js 15, Supabase, Gemini Smart Paste AI, $0 WASM cutout, 3D Studio).',
      },
      {
        vi: 'Dự án Inox B2B: Khảo sát & đề xuất giải pháp Web vận hành thu chi tối giản (“Zero-Jargon”) cho chuỗi Cung ứng → Gia công → Đại lý.',
        en: 'Stainless Steel B2B: Delivered a Zero-Jargon web cashflow & operations proposal covering Supply → Fabrication → Dealers.',
      },
    ],
  },
  {
    id: 'tl-fsoft',
    roles: ['all', 'erp', 'sap'],
    period: { vi: '08/2024 – 01/2025', en: 'Aug 2024 – Jan 2025' },
    role: { vi: 'Thực tập sinh SAP ERP / Business Analyst (Trọng tâm ABAP)', en: 'SAP ERP / Business Analyst Intern (ABAP Focus)' },
    organization: { vi: 'FPT Software', en: 'FPT Software' },
    location: { vi: 'Hà Nội', en: 'Hanoi' },
    type: 'internship',
    highlight: { vi: 'Transport Checking System (09–12/2024)', en: 'Transport Checking System (Sep–Dec 2024)' },
    points: [
      {
        vi: 'Học vận hành các module MM, SD, FI/CO, PP trên S/4HANA & SAPGUI; thực hành tạo Master Data, mua bán/xuất nhập kho và viết FS/TS với trọng tâm ABAP.',
        en: 'Trained across MM, SD, FI/CO, PP on S/4HANA & SAPGUI; handled Master Data, logistics ops, and ABAP-focused FS/TS specifications.',
      },
      {
        vi: 'Thực hiện dự án Transport Checking System (09/2024 – 12/2024): viết BRD, SRS, FS, TS và hoàn thiện trên SAP DEV Client 302 tích hợp ATC/SCI, SendGrid & ChatGPT.',
        en: 'Built Transport Checking System (Sep–Dec 2024): authored BRD/SRS/FS/TS and shipped on SAP DEV Client 302 with ATC/SCI, SendGrid & ChatGPT.',
      },
    ],
  },
  {
    id: 'tl-fptu',
    roles: ['all', 'gov', 'erp', 'sap'],
    period: { vi: '10/2021 – 10/2025', en: 'Oct 2021 – Oct 2025' },
    role: { vi: 'Kỹ sư Công nghệ Thông tin (K17) — Chuyên ngành hẹp Kỹ thuật phần mềm - SAP', en: 'B.Sc. Information Technology (K17) — Software Engineering - SAP' },
    organization: { vi: 'Đại học FPT Hà Nội', en: 'FPT University Hanoi' },
    location: { vi: 'Hà Nội · Chuyên ngành hẹp SAP ERP', en: 'Hanoi · SAP ERP Specialization' },
    type: 'education',
    highlight: { vi: 'Đầu tư 50M VNĐ (CURA)', en: '50M VND Funded (CURA)' },
    collapsedFootnote: {
      vi: 'Niên khóa K17 (10/2021 – 10/2025) · Điểm tích lũy (GPA): 3.20 / 4.0',
      en: 'Cohort K17 (Oct 2021 – Oct 2025) · Cumulative GPA: 3.20 / 4.0',
    },
    points: [
      {
        vi: 'Theo học chuyên ngành hẹp Kỹ thuật phần mềm – SAP, kết hợp nền tảng lập trình Java/Web vững chắc.',
        en: 'Majored in Software Engineering – SAP alongside strong Java & Web development foundations.',
      },
      {
        vi: 'Tham gia phân tích nghiệp vụ, thiết kế sản phẩm và lập trình Flutter + GPT API cho dự án ứng dụng quét chỉ số GI thực phẩm CURA (được ĐH FPT đầu tư 50.000.000 VNĐ).',
        en: 'Contributed to business analysis, product design, and Flutter + GPT API development for CURA Food GI Scanner (funded 50,000,000 VND by FPT University).',
      },
    ],
  },
];

export const CONSULTING_SERVICES: ConsultingService[] = [
  {
    id: 'svc-brand-web',
    icon: 'rocket',
    title: {
      vi: 'Xây dựng Website Thương hiệu & Showroom Số (A–Z)',
      en: 'End-to-End Brand Website & Digital Showroom',
    },
    audience: {
      vi: 'Chủ shop cao cấp, Thương hiệu cá nhân, Sản phẩm giá trị cao',
      en: 'Boutique Brands, High-Ticket Retail & Personal Showrooms',
    },
    description: {
      vi: 'Không chỉ thiết kế giao diện sang trọng chuẩn SEO mà còn tích hợp công cụ nhập liệu AI (Smart Paste) giúp chủ thương hiệu không rành IT vẫn tự vận hành trơn tru với chi phí hạ tầng tối ưu.',
      en: 'Luxury SEO-ready storefronts paired with AI-assisted admin workflows (like Smart Paste) so non-technical owners manage inventory effortlessly at near-zero hosting cost.',
    },
    deliverables: [
      { vi: 'Tư vấn cấu trúc danh mục, bộ lọc & phễu chuyển đổi khách hàng', en: 'Catalog taxonomy, multi-facet filtering & lead funnel strategy' },
      { vi: 'Thiết kế UI/UX Luxury + Code Next.js tốc độ cao & SEO từng mã SP', en: 'High-speed Next.js UI/UX + granular product SEO' },
      { vi: 'Cổng quản trị tiếng Việt tối giản & tích hợp AI tự động hóa', en: 'Plain-Vietnamese Admin & AI listing automation' },
    ],
  },
  {
    id: 'svc-b2b-ops',
    icon: 'layers',
    title: {
      vi: 'Tư vấn Số hóa Vận hành & Thu chi Doanh nghiệp / Hộ KD',
      en: 'SME & Household Business Operations Blueprint',
    },
    audience: {
      vi: 'Xưởng gia công, Đại lý phân phối B2B, Hộ kinh doanh (Inox, Vật liệu...)',
      en: 'Fabrication Workshops, B2B Distributors & Household Businesses',
    },
    description: {
      vi: 'Khảo sát trực tiếp quy trình nhập – gia công – bán hàng – công nợ và đề xuất giải pháp phần mềm “Zero-Jargon”: ẩn sự phức tạp của kế toán & công nghệ sau thao tác cực kỳ dễ dùng.',
      en: 'On-the-ground workflow discovery across procurement, fabrication, dealer sales, and debt — translated into jargon-free operational tools.',
    },
    deliverables: [
      { vi: 'Khảo sát quy trình As-Is & chỉ rõ điểm thất thoát chi phí/công nợ', en: 'As-Is operational audit & cashflow leakage mapping' },
      { vi: 'Đề xuất kiến trúc Web quản lý Thu Chi – Công nợ tối giản', en: 'Simplified Web Cashbook & Receivables architecture proposal' },
      { vi: 'Tài liệu đặc tả URD/Prototype sẵn sàng bàn giao lập trình', en: 'Build-ready URD & Interactive Prototype blueprint' },
    ],
  },
  {
    id: 'svc-ba-advisory',
    icon: 'compass',
    title: {
      vi: 'Chuẩn hóa Tài liệu BA, Quy trình ERP & Biểu mẫu động',
      en: 'BA Specification, ERP Workflow & Dynamic Form Advisory',
    },
    audience: {
      vi: 'Đội ngũ phát triển phần mềm, Startup hoặc Doanh nghiệp chuyển đổi số',
      en: 'Product Teams, Startups & Digital Transformation Projects',
    },
    description: {
      vi: 'Hỗ trợ gỡ rối kho yêu cầu lộn xộn, thiết kế chuẩn URD/SRS/FS/TS, luồng tích hợp API, cấu trúc biểu mẫu động và kịch bản kiểm thử UAT trước khi bàn giao khách hàng.',
      en: 'Structuring messy requirements into clean URD/SRS/FS/TS specs, API mappings, dynamic eForm schemas, and E2E acceptance test plans.',
    },
    deliverables: [
      { vi: 'Bộ tài liệu URD / SRS / FS / TS & Sơ đồ BPMN / State chuẩn', en: 'URD / SRS / FS / TS & BPMN / State Diagrams' },
      { vi: 'Mapping dữ liệu liên thông API & Cấu hình JSON Schema', en: 'API Data Mapping & JSON Schema Architecture' },
      { vi: 'Rà soát chéo UI vs Đặc tả & Kịch bản Unit/E2E Test', en: 'UI–Spec Gap Audit & E2E Test Plans' },
    ],
  },
];

export function pickText(text: LocalizedText, lang: Language): string {
  return text[lang];
}
