# CRM Panel

> A modern, feature-rich Customer Relationship Management (CRM) panel built with React, TypeScript, and Material UI.

![CRM Panel](https://via.placeholder.com/1200x600/252f3e/ffffff?text=CRM+Panel)

## 🚀 Demo

🔗 **Live Demo:** [https://crm-panel-l1hs5jffj-yakkobkhedrii-gmailcoms-projects.vercel.app/](https://crm-panel-l1hs5jffj-yakkobkhedrii-gmailcoms-projects.vercel.app/)

### Dashboard
![Dashboard](public/screenshots/dashboard.png)

### Customers
![Customers](public/screenshots/customers.png)

### Reports
![Reports](public/screenshots/reports.png)

### Charts
![Charts](public/screenshots/charts.png)

### Kanban
![Kanban](public/screenshots/kanban.png)

### Calander
![Calander](public/screenshots/calander.png)

### Products
![Products](public/screenshots/products.png)

### Invoices
![Invoices](public/screenshots/invoices.png)

## ✨ Features

- **Customers Management** — CRUD مشتریان با فرم‌های پیشرفته
- **Deals (Kanban)** — مدیریت معاملات با Drag & Drop
- **Tasks** — مدیریت کارها با اولویت و وضعیت
- **Reports** — گزارش‌های فروش با نمودار
- **Invoices** — فاکتورها با محاسبه خودکار مالیات
- **Products** — مدیریت محصولات با دسته‌بندی
- **Calendar** — تقویم رویدادها
- **Charts** — نمودارهای Line, Bar, Pie (ApexCharts)
- **Chat** — گفتگوی real-time با WebSocket
- **Dashboard** — داشبورد Analytics
- **i18n** — پشتیبانی از فارسی و انگلیسی (RTL)
- **Dark/Light Mode** — تم تاریک و روشن
- **Responsive** — سازگار با موبایل و دسکتاپ

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 19 + Vite 6 |
| **Language** | TypeScript 5 |
| **UI Library** | Material UI 7 |
| **State Management** | TanStack Query (React Query) 5 |
| **HTTP Client** | ky |
| **Form** | React Hook Form + Zod |
| **Mock API** | MSW (Mock Service Worker) |
| **Charts** | ApexCharts |
| **Drag & Drop** | @hello-pangea/dnd |
| **i18n** | i18next + react-i18next |
| **Styling** | Tailwind CSS 4 |
| **Routing** | React Router 7 |

## 📁 Architecture

این پروژه از **Feature-Based Architecture** استفاده می‌کنه. هر feature یه پوشه مستقل داره با ساختار یکسان:


### چرا این معماری؟

| ویژگی | مزیت |
|--------|-------|
| **Scalability** | تیم‌ها می‌تونن موازی کار کنن |
| **Maintainability** | پیدا کردن کد آسونه |
| **Team-Friendly** | merge conflict صفر |
| **Testability** | هر لایه جدا تست می‌شه |

## 🎯 Key Decisions

### چرا React Query؟

برای **Server State** استفاده کردم، نه Client State. مزایا:
- Cache خودکار
- Retry خودکار
- Background Refetch
- Optimistic Update
- کد کمتر

### چرا MSW؟

چون بک‌اند آماده نبود. MSW یه **بک‌اند قلابی** تو مرورگر هست:
- کد **نمی‌فهمه** که داره با mock کار می‌کنه
- بعداً که بک‌اند واقعی ساختم، فقط `mswMockAdapter.ts` حذف می‌شه
- CRUD کامل بدون سرور

### چرا Feature-Based؟

- **Scalability:** تیم‌ها موازی
- **Maintainability:** کد پیدا می‌شه
- **Team-Friendly:** merge conflict صفر

### چرا rightSidebar؟

UX بهتر:
- کاربر لیست رو می‌بینه
- فرم کنارش باز می‌شه
- **بدون** رفتن به صفحه جدید

## 🚦 Getting Started

### Prerequisites

- Node.js 22+
- npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/yakoobkhedri/crm-panel.git

# Navigate to the project
cd crm-panel

# Install dependencies
npm install

# Start dev server
npm run dev

Email: admin@fusetheme.com
Password: any (not empty)

npm run build

npm run preview

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

crm-panel/
├── public/                      # فایل‌های استاتیک
│   ├── assets/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   └── mockServiceWorker.js
├── src/
│   ├── @auth/                   # احراز هویت
│   ├── @fuse/                   # زیرساخت Fuse
│   ├── @i18n/                   # چندزبانه
│   ├── @mock-utils/             # Mock API
│   ├── app/                     # اپ اصلی
│   │   └── (control-panel)/
│   │       └── apps/            # featureها
│   ├── components/              # کامپوننت‌های مشترک
│   ├── configs/                 # کانفیگ‌ها
│   ├── contexts/                # Contextهای سراسری
│   ├── hooks/                   # hookهای سراسری
│   ├── styles/                  # CSS
│   ├── utils/                   # ابزارها
│   └── index.tsx                # نقطه ورود
└── package.json


🔧 Scripts
Script	Description
npm run dev	اجرای dev server
npm run build	ساخت production
npm run preview	پیش‌نمایش build
npm run lint	اجرای ESLint
npm run lint:fix	اجرای ESLint + fix
🌍 i18n

پروژه از i18next استفاده می‌کنه:

    فارسی (پیش‌فرض) — RTL

    انگلیسی — LTR

تغییر زبان

از LanguageSwitcher تو Navbar استفاده کن.
🎨 Theme

    Dark Mode — تم تاریک

    Light Mode — تم روشن

از ThemeSwitcher تو Navbar استفاده کن.
🤝 Contributing

    Fork the project

    Create your feature branch (git checkout -b feature/AmazingFeature)

    Commit your changes (git commit -m 'Add some AmazingFeature')

    Push to the branch (git push origin feature/AmazingFeature)

    Open a Pull Request

📄 License

این پروژه تحت لایسنس MIT منتشر شده.
👨‍💻 Author

Yakoob khedri

    GitHub: https://github.com/yakoobkhedri/crm-panel.git

    LinkedIn: https://www.linkedin.com/in/yakoob-khedri-b20478145

    Email: yakkobkhedrii@gmail.com

🙏 Acknowledgments

    Fuse React — قالب پایه

    Material UI — کتابخونه UI

    TanStack Query — State Management

    MSW — Mock API

    ApexCharts — نمودارها

