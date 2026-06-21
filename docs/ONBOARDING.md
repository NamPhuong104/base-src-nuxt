# Onboarding cho Dev mới

Chào mừng bạn đến với project! Đọc file này trước khi code.

**Thời gian onboard:** 30-60 phút

## Checklist

```
[ ] Bước 1: Setup môi trường
[ ] Bước 2: Chạy được project local
[ ] Bước 3: Đọc ARCHITECTURE.md
[ ] Bước 4: Đọc CONVENTION.md
[ ] Bước 5: Đọc source code mẫu
[ ] Bước 6: Làm task đầu tiên
[ ] Bước 7: Submit PR đầu tiên
```

## Bước 1: Setup môi trường

### Yêu cầu

| Tool    | Version                    |
| ------- | -------------------------- |
| Node.js | >= 20 (khuyến nghị 22 LTS) |
| npm     | >= 10                      |
| Git     | Latest                     |
| VS Code | Latest                     |

### VS Code Extensions

- Vue Official (Volar)
- Tailwind CSS IntelliSense
- ESLint
- Prettier
- Error Lens

## Bước 2: Chạy project

```bash
# Clone
git clone <repo-url>
cd base-src-nuxt

# Cài deps
npm install

# Copy env
cp .env.example .env

# Run
npm run dev
```

Mở `http://localhost:3000`

✅ Thấy Header, Hero, Highlights, Form, Footer → setup OK!

## Bước 3: Đọc ARCHITECTURE

👉 [ARCHITECTURE.md](./ARCHITECTURE.md)

**Tóm tắt:**

```
app/
├─ pages/      Định nghĩa route (mỏng)
├─ features/   Code theo tính năng
├─ shared/     Code dùng chung
├─ layouts/
└─ plugins/
```

## Bước 4: Đọc CONVENTION

👉 [CONVENTION.md](./CONVENTION.md)

**Quy tắc quan trọng nhất:**

1. Component có **prefix theo feature**: `HomeHero`, `ProductCard`
2. Shared component có prefix **`App`**: `AppHeader`
3. UI component có prefix **`Ui`**: `UiButton`
4. Page **mỏng**, chỉ compose
5. Logic feature → trong feature
6. Chỉ đưa vào `shared/` khi dùng ở **3+ nơi**

## Bước 5: Đọc source code mẫu

### 5.1 Hiểu route

Mở `app/pages/index.vue`:

```vue
<template>
  <HomeHero />
  <HomeHighlights />
  <HomeNewsletter />
</template>
```

🎯 Page chỉ compose, không có business logic.

### 5.2 Hiểu feature

Mở `app/features/home/`:

```
home/
├─ components/
│  ├─ HomeHero.vue
│  ├─ HomeHighlights.vue
│  └─ HomeNewsletter.vue
├─ data/
│  └─ home.mock.ts
└─ types/
   └─ home.ts
```

🎯 Mọi thứ liên quan đến "home" đều ở đây.

### 5.3 Hiểu shared

Mở `app/shared/`:

```
shared/
├─ components/
│  ├─ app/        AppHeader, AppFooter
│  └─ ui/         UiButton, UiInput
├─ composables/
├─ stores/
├─ utils/
└─ validators/
```

🎯 Đây là "công cụ dùng chung" của toàn app.

### 5.4 Hiểu form validation

Mở `app/features/home/components/HomeNewsletter.vue`:

- Import schema từ `shared/validators/`
- Dùng `useForm` của VeeValidate
- Dùng `defineField` để bind input

## Bước 6: Task đầu tiên

### Easy ⭐

#### Task 1: Đổi nội dung Hero

File: `app/features/home/components/HomeHero.vue`

#### Task 2: Thêm mock data

File: `app/features/home/data/home.mock.ts`
Thêm 1 highlight mới vào array.

#### Task 3: Đổi màu primary

File: `app/assets/css/main.css`
Đổi biến `--primary` sang màu khác.

### Medium ⭐⭐

#### Task 4: Thêm section mới

1. Tạo `app/features/home/components/HomeFeatures.vue`
2. Thêm mock data trong `home.mock.ts`
3. Import vào `app/pages/index.vue`

#### Task 5: Thêm field validation

File: `app/features/home/components/HomeNewsletter.vue`
Thêm field "name" với validation min 2 ký tự.

#### Task 6: Tạo composable

File: `app/shared/composables/useToast.ts`
Implement function hiển thị notification.

### Hard ⭐⭐⭐

#### Task 7: Tạo feature mới `about`

1. Tạo `app/features/about/`
2. Tạo components, data, types
3. Tạo route `app/pages/about.vue`
4. Link từ header

#### Task 8: Thêm shadcn component mới

```bash
npm run shadcn:add dialog
```

Dùng dialog đó tạo modal confirm trong newsletter form.

## Bước 7: Submit PR đầu tiên

### Git workflow

```bash
# 1. Pull code mới
git checkout main
git pull origin main

# 2. Tạo branch mới
git checkout -b feature/onboarding-task

# 3. Code...

# 4. Commit
git add .
git commit -m "feat(home): add new highlight section"

# 5. Push
git push origin feature/onboarding-task

# 6. Tạo Pull Request trên GitHub
```

### Commit message convention

```
<type>(<scope>): <subject>

Types:
- feat:     Tính năng mới
- fix:      Sửa bug
- docs:     Thay đổi docs
- style:    Format code
- refactor: Refactor
- chore:    Config, deps...

Examples:
✅ feat(auth): add OTP verification
✅ fix(cart): correct total calculation
✅ docs: update onboarding guide
```

### PR Checklist

```
[ ] Code chạy được local
[ ] Đã test các case chính
[ ] Đã đọc lại CONVENTION.md
[ ] Component đúng folder
[ ] Naming đúng convention
[ ] Không có console.log thừa
```

## Tools hay dùng

### Add shadcn component

```bash
# Add 1 component (auto fix lỗi type)
npm run shadcn:add dialog

# Add nhiều cùng lúc
npm run shadcn:add card badge avatar
```

### Fix lỗi shadcn nếu cần

```bash
npm run shadcn:fix
```

## Troubleshooting

### Lỗi: `Cannot find module '~/shared/...'`

```bash
npx nuxi prepare
```

Reload VS Code: `Ctrl+Shift+P` → `Reload Window`

### Lỗi: Tailwind không apply

1. Check `tailwind.config.ts` có path đúng không
2. Restart dev server
3. Xóa cache: `.nuxt/`

### Lỗi: Hydration mismatch

Dùng `useState` thay vì `ref` cho shared state:

```ts
// ❌
const value = ref(false)

// ✅
const value = useState("key", () => false)
```

Hoặc dùng `<ClientOnly>`:

```vue
<ClientOnly>
  <ComponentUsingWindow />
</ClientOnly>
```

### Lỗi: Port 3000 đã dùng

```bash
npm run dev -- --port 3001
```

### Lỗi: Build lỗi sau khi cài package mới

```bash
# Windows PowerShell
Remove-Item -Recurse -Force node_modules, .nuxt, package-lock.json
npm install
```

### Lỗi: Shadcn component compile error

```bash
npm run shadcn:fix
npm run dev
```

## Cần trợ giúp?

### Tự debug trước

1. Check terminal có lỗi gì
2. Check browser console (F12)
3. Restart dev server
4. Xóa `.nuxt/` chạy lại

### Đọc docs

1. [ARCHITECTURE.md](./ARCHITECTURE.md)
2. [CONVENTION.md](./CONVENTION.md)
3. [README.md](../README.md)

### Hỏi team

Cung cấp:

- Lỗi gì (screenshot/log)
- Đã thử cách nào
- Branch/PR liên quan

## Tài liệu tham khảo

- [Nuxt 4 Docs](https://nuxt.com/docs)
- [Vue 3 Docs](https://vuejs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn-vue](https://www.shadcn-vue.com/)
- [VeeValidate](https://vee-validate.logaretm.com/v4/)
- [Zod](https://zod.dev/)
- [Pinia](https://pinia.vuejs.org/)
- [VueUse](https://vueuse.org/)

---

## Sẵn sàng code!

Sau khi hoàn thành checklist này, bạn đã sẵn sàng đóng góp.

> 💡 **Tip:** Đọc code của người khác trong project là cách tốt nhất để học pattern.

**Chúc bạn code vui vẻ!** 🚀
