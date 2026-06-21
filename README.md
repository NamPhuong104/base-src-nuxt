# Base Src Nuxt 4

Starter template Nuxt 4 theo hướng **feature-based architecture**. Dùng làm nền cho mọi project Nuxt mới.

## Tech Stack

- **Nuxt 4** — Vue meta-framework
- **TypeScript** — Type safety
- **Tailwind CSS v3** — Utility-first CSS
- **shadcn-vue** — UI components (copy-paste)
- **Pinia** — State management
- **VeeValidate + Zod** — Form & validation
- **VueUse** — Composable utilities

## Yêu cầu

- Node.js >= 20 (khuyến nghị 22 LTS)
- npm hoặc pnpm

## Cài đặt & chạy

```bash
# Cài dependencies
npm install

# Copy file env
cp .env.example .env

# Chạy dev server
npm run dev
```

Mở `http://localhost:3000`

## Scripts

| Lệnh                        | Mô tả                              |
| --------------------------- | ---------------------------------- |
| `npm run dev`               | Chạy dev server                    |
| `npm run build`             | Build production                   |
| `npm run preview`           | Preview build                      |
| `npm run shadcn:add <name>` | Add component shadcn + auto fix    |
| `npm run shadcn:fix`        | Fix lỗi type của shadcn components |

## Cấu trúc thư mục

```
app/
├─ features/        Mỗi feature 1 folder (home, auth, products...)
├─ shared/          Code dùng chung
│  ├─ components/
│  │  ├─ app/      Business components (AppHeader, AppFooter)
│  │  └─ ui/       Shadcn UI components
│  ├─ composables/
│  ├─ stores/
│  ├─ utils/
│  └─ validators/
├─ layouts/
├─ pages/
└─ plugins/

docs/
├─ ARCHITECTURE.md   Kiến trúc chi tiết
├─ CONVENTION.md     Quy tắc code
└─ ONBOARDING.md     Hướng dẫn dev mới

server/api/          API endpoints
```

## Đọc theo thứ tự

Nếu bạn mới vào project, đọc theo thứ tự sau:

1. [docs/ONBOARDING.md](./docs/ONBOARDING.md) — Bắt đầu từ đâu
2. [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Hiểu cấu trúc
3. [docs/CONVENTION.md](./docs/CONVENTION.md) — Quy tắc code
4. `app/pages/index.vue` — Entry point
5. `app/features/home/` — Feature mẫu

## Thêm shadcn component

```bash
# Add component (tự động fix lỗi type)
npm run shadcn:add dialog

# Add nhiều cùng lúc
npm run shadcn:add card badge avatar
```

## Convention nhanh

- Component feature: `HomeHero`, `ProductCard` (prefix theo feature)
- Component shared: `AppHeader`, `AppFooter` (prefix `App`)
- Component UI: `UiButton`, `UiInput` (prefix `Ui`)
- Page mỏng, chỉ compose components
- Logic feature nằm trong feature đó
- Chỉ đưa vào `shared/` khi dùng ở 3+ nơi

Chi tiết tại [CONVENTION.md](./docs/CONVENTION.md).

## License

Phuong
