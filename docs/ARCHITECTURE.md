# Architecture

Tài liệu giải thích kiến trúc của project.

## Triết lý: Feature-Based

Code tổ chức theo **tính năng** thay vì theo loại file.

### So sánh

**Cách cũ (component-based):**

```
components/
├─ buttons/
├─ modals/
└─ forms/
```

→ Sửa 1 tính năng phải nhảy nhiều folder.

**Cách mới (feature-based):**

```
features/
├─ auth/
│  ├─ components/
│  └─ composables/
└─ cart/
   ├─ components/
   └─ composables/
```

→ Mở 1 folder thấy mọi thứ liên quan.

## 3 Layer chính

```
┌─────────────────────────────┐
│ Pages (pages/)              │ ← Routing, compose components
├─────────────────────────────┤
│ Features (features/)        │ ← Business logic theo tính năng
├─────────────────────────────┤
│ Shared (shared/)            │ ← Code dùng chung
└─────────────────────────────┘
```

### 1. Pages (`app/pages/`)

- Định nghĩa route (file-based)
- **Phải mỏng** — chỉ compose component
- Không có business logic phức tạp

✅ **Đúng:**

```vue
<template>
  <HomeHero />
  <HomeHighlights />
  <HomeNewsletter />
</template>
```

❌ **Sai:**

```vue
<script setup>
// 200 dòng logic ở page
async function fetchData() { ... }
function handleFilter() { ... }
</script>
```

### 2. Features (`app/features/`)

Mỗi feature là một "cục" độc lập:

```
features/home/
├─ components/      UI của feature
├─ composables/     Logic riêng feature (nếu có)
├─ data/            Mock data hoặc constants
├─ stores/          Pinia store (nếu cần)
├─ types/           TypeScript types
└─ validators/      Zod schemas (nếu có)
```

Không phải feature nào cũng cần đủ folder. Chỉ tạo khi cần.

### 3. Shared (`app/shared/`)

Chỉ chứa code **thật sự dùng lại** ở nhiều feature:

```
shared/
├─ components/
│  ├─ app/         Business shared (AppHeader, AppFooter)
│  └─ ui/          UI primitives (UiButton, UiInput)
├─ composables/    Composables dùng chung
├─ stores/         Global stores
├─ utils/          Utility functions
└─ validators/     Schemas dùng chung
```

## Luồng chạy

```
1. Browser request "/"
       ↓
2. app/app.vue boot
       ↓
3. layouts/default.vue bọc page
       ↓
4. pages/index.vue render
       ↓
5. Page compose components từ features
       ↓
6. Features dùng shared khi cần
```

## Auto-Import

Nuxt tự import (không cần `import` thủ công):

| Loại       | Path                     | Cách dùng          |
| ---------- | ------------------------ | ------------------ |
| Component  | `shared/components/app/` | `<AppHeader />`    |
| Component  | `shared/components/ui/`  | `<UiButton />`     |
| Component  | `features/*/components/` | `<HomeHero />`     |
| Composable | `shared/composables/`    | `useAppMeta()`     |
| Store      | `shared/stores/`         | `useAppStore()`    |
| Validator  | `shared/validators/`     | `newsletterSchema` |

Config tại `nuxt.config.ts`:

```ts
components: [
  { path: '~/shared/components/app', prefix: 'App' },
  { path: '~/shared/components/ui', prefix: 'Ui' },
  { path: '~/features', pattern: '**/components/**/*.vue', pathPrefix: false },
],

imports: {
  dirs: [
    'shared/composables',
    'shared/stores',
    'shared/validators',
    'features/*/composables',
    'features/*/stores',
  ],
},
```

## Quy tắc quyết định

### "Component này đặt ở đâu?"

```
Có business logic không?
├─ KHÔNG → Là UI primitive (button, input)?
│         ├─ CÓ    → shared/components/ui/
│         └─ KHÔNG → shared/components/app/
│
└─ CÓ → Dùng ở 1 hay nhiều feature?
        ├─ 1 FEATURE → features/[name]/components/
        └─ NHIỀU    → shared/components/app/
```

### "Logic này đặt ở đâu?"

| Loại logic               | Đặt tại                        |
| ------------------------ | ------------------------------ |
| Logic riêng feature      | `features/[name]/composables/` |
| Logic dùng nhiều feature | `shared/composables/`          |
| Global state             | `shared/stores/`               |
| State riêng feature      | `features/[name]/stores/`      |
| Format/transform         | `shared/utils/`                |
| Validation chung         | `shared/validators/`           |
| Validation riêng feature | `features/[name]/validators/`  |

## Quy tắc 3 lần (Rule of Three)

> Chỉ move code vào `shared/` khi được dùng ở **3 nơi trở lên**.

```
Lần 1: Để ở feature, viết riêng
Lần 2: Vẫn để riêng (có thể duplicate)
Lần 3: Move lên shared/ và refactor
```

## Khi nào tạo feature mới?

### ✅ Tạo khi:

- Có business domain rõ ràng (auth, cart, products...)
- Có ít nhất 2-3 components liên quan
- Có khả năng mở rộng

### ❌ KHÔNG tạo cho:

- 1 component đơn lẻ → đặt ở `shared/`
- 1 utility nhỏ → đặt ở `shared/utils/`
- 1 composable đơn giản → đặt ở `shared/composables/`

## Anti-patterns cần tránh

### ❌ Page chứa quá nhiều logic

→ Tách vào `features/[name]/composables/`

### ❌ Import chéo giữa features

```ts
// features/cart/components/CartItem.vue
import { useAuth } from "~/features/auth/composables/useAuth" // ❌
```

→ Nếu cần share, đưa lên `shared/`

### ❌ Component tên quá chung

- `Card.vue`, `Modal.vue`, `Form.vue` → trùng tên
- Đặt: `AppProductCard.vue` hoặc theo feature

### ❌ Mọi thứ nhét vào shared

- Code chỉ dùng 1 nơi → để ở feature đó
- Áp dụng Rule of Three

## Khi nào cần refactor?

- ❌ Component vượt 300 dòng → tách nhỏ
- ❌ Feature có > 20 file → cân nhắc tách thành 2 feature
- ❌ File trong `shared/` chỉ dùng 1 nơi → move về feature
- ❌ Logic trùng giữa 2 feature → đưa lên `shared/`
- ❌ Page có > 100 dòng logic → tách vào feature

## Tổng kết

> **Code liên quan đến nhau nên nằm gần nhau.**

Feature-based giúp:

- Tổ chức code theo cách business team nghĩ
- Scale dễ dàng khi project lớn
- Onboard nhanh cho dev mới
- Tách team theo feature dễ dàng
