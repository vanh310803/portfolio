import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { PortfolioProvider } from '@/context/portfolio-context';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hoàng Việt Anh — Business Analyst & Digital Solution Consultant',
  description:
    'Portfolio cá nhân của Hoàng Việt Anh: Business Analyst chuyên sâu khối Chính phủ, SAP ERP (FPT Software), sản phẩm AI (CURA - đầu tư 50 triệu VNĐ từ ĐH FPT) và tư vấn triển khai Web thương hiệu / B2B.',
  keywords: [
    'Hoàng Việt Anh',
    'Business Analyst',
    'SAP ERP',
    'ABAP',
    'Government BA',
    'Digital Solution Consultant',
    'CURA',
    'Anytime Authentic',
    'Portfolio BA',
  ],
  openGraph: {
    title: 'Hoàng Việt Anh — Business Analyst & Digital Solution Consultant',
    description:
      'Chuyển hóa bài toán nghiệp vụ phức tạp thành giải pháp số chuẩn mực — từ hệ thống Chính phủ, SAP ERP đến sản phẩm AI và Website thương hiệu.',
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: 'en_US',
  },
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('hva-theme');
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    var l = localStorage.getItem('hva-lang');
    if (l === 'en' || l === 'vi') {
      document.documentElement.lang = l;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-blue-600/20">
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
