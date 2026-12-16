# Hoàng Việt Anh — Business Analyst & Digital Solution Consultant Portfolio

Website Portfolio thương hiệu cá nhân song ngữ (**Tiếng Việt – Tiếng Anh**), hỗ trợ chuyển đổi **Light / Dark Mode**, hiệu ứng tương tác theo cử chỉ (**Framer Motion + Spotlight + 3D Tilt**) và trang CV tối ưu in PDF (`/cv`).

## Tech Stack
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (class-based Dark Mode & blueprint design system)
- **Motion & Icons:** Framer Motion + Lucide React

## Cấu trúc nội dung chính
- **Hero & Metrics:** Định vị BA khối Chính phủ / SAP ERP & Tư vấn giải pháp số, tích hợp liên hệ nhanh (Zalo, Email, LinkedIn, GitHub).
- **3 Trụ cột Giá trị & Quy trình BA 4 bước:** Khảo sát As-Is → Mô hình hóa To-Be/Data → URD/SRS/Prototype → Đồng hành Dev & E2E UAT.
- **7 Case Studies chuyên sâu (có bộ lọc & Modal sơ đồ BA tương tác):**
  1. Phần mềm Quản lý Địa bàn — UBND Phường Thanh Liệt (`24 URD v0.2`, `210 UC`, `228 biểu mẫu`)
  2. Hệ thống Dịch vụ công & Cấp phép — Cục Tần số Vô tuyến điện (`312 biểu mẫu động`, API mapping, Tần số, 16 Giấy phép, Thông báo phí)
  3. Anytime Authentic — Showroom Số & AI Đồng hồ Chính hãng (`A–Z Build`, `https://anytime-authentic.vercel.app`)
  4. CURA — Ứng dụng AI Quét Thực phẩm & Chỉ số GI (`Flutter + GPT API`, đầu tư `50.000.000 VNĐ` từ ĐH FPT)
  5. Transport Checking System & SAP S/4HANA Configuration (`FPT Software`, `08/2024 – 01/2025`)
  6. Giải pháp Web Vận hành & Thu chi Inox B2B (`Solution Proposal` — Zero-Jargon Operations)
  7. Hệ thống Tích hợp EVNICT (`ServiceDesk Plus ↔ Azure DevOps`, `5 tài liệu chuẩn EVN`)
- **Trang CV In PDF (`/cv`):** Bố cục chuẩn A4 song ngữ Việt – Anh hỗ trợ xuất PDF trực tiếp.

## Chạy dự án trên máy cá nhân

```powershell
npm.cmd install
npm.cmd run dev
```

Mở trình duyệt tại `http://localhost:3000` (và `http://localhost:3000/cv` cho trang CV).

## Kiểm tra chất lượng & Build Production

```powershell
npm.cmd run typecheck
npm.cmd run build
```
