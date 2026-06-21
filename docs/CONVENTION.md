# Code Convention

Quy tắc code chuẩn cho cả team. Đọc kỹ trước khi PR.

## 1. Naming Components

### Feature components — prefix theo feature

✅ **Đúng:**

- `HomeHero.vue`
- `HomeHighlights.vue`
- `ProductCard.vue`
- `AuthLoginForm.vue`

❌ **Sai (quá chung):**

- `Hero.vue`
- `Card.vue`
- `Form.vue`

### Shared components — prefix `App`

- `AppHeader.vue`
- `AppFooter.vue`
- `AppSectionTitle.vue`
- `AppBreadcrumb.vue`

### UI components (Shadcn) — prefix `Ui`

- `<UiButton />`
- `<UiInput />`
- `<UiDialog />`

## 2. File Naming

| Loại          | Convention                   | Ví dụ                  |
| ------------- | ---------------------------- | ---------------------- |
| Component Vue | PascalCase.vue               | `HomeHero.vue`         |
| Composable    | camelCase.ts (bắt đầu `use`) | `useAppMeta.ts`        |
| Store         | name.store.ts                | `app.store.ts`         |
| Validator     | name.schema.ts               | `newsletter.schema.ts` |
| Type          | name.ts                      | `home.ts`              |
| Mock data     | name.mock.ts                 | `home.mock.ts`         |
| Utility       | camelCase.ts                 | `formatCurrency.ts`    |
| Page          | kebab-case.vue               | `dang-nhap.vue`        |

## 3. Variable & Function Naming

```ts
// ✅ Đúng
const userName = "John"
const isLoggedIn = true
const MAX_RETRY = 3

// Function: verb + noun
function fetchProducts() {}
function calculateTotal() {}

// Boolean function: is/has/can/should
function isValidEmail() {}
function hasPermission() {}

// Event handler: handle/on
function handleSubmit() {}
function onUserClick() {}

// ❌ Sai
const u = "John" // Quá tắt
const logged = true // Thiếu is/has
function products() {} // Thiếu verb
```

## 4. TypeScript

```ts
// ✅ interface cho object
interface User {
  id: string
  name: string
}

// ✅ type cho union/primitive
type Status = 'pending' | 'active' | 'closed'

// ✅ Import type với keyword `type`
import type { User } from '~/shared/types/user'

// ❌ Tránh any
const data: any = ...     // Bad
const data: unknown = ... // OK nếu chưa biết type
```

## 5. Form Validation

### Schema location

```
# Dùng chung
shared/validators/newsletter.schema.ts

# Riêng feature
features/auth/validators/login.schema.ts
```

### Schema pattern

```ts
import { toTypedSchema } from "@vee-validate/zod"
import { z } from "zod"

export const loginSchema = toTypedSchema(
  z.object({
    email: z.string().email("Email không hợp lệ"),
    password: z.string().min(6, "Tối thiểu 6 ký tự")
  })
)

// Export type kèm
export type LoginForm = z.infer<typeof loginSchema>
```

### Dùng trong component

```vue
<script setup lang="ts">
import { loginSchema } from "~/features/auth/validators/login.schema"

const { handleSubmit, errors, defineField } = useForm({
  validationSchema: loginSchema
})

const [email, emailAttrs] = defineField("email")

const onSubmit = handleSubmit((values) => {
  console.log(values)
})
</script>
```

## 6. Composables

```ts
// ✅ Đúng
export function useAuth() {}
export function useProductFilter() {}

// ❌ Sai
export function auth() {} // Thiếu use
export function UseAuth() {} // PascalCase sai
export function useHelper() {} // Quá chung
```

### Structure chuẩn

```ts
export function useCart() {
  // State
  const items = ref<CartItem[]>([])

  // Computed
  const total = computed(() => items.value.reduce((sum, item) => sum + item.price, 0))

  // Actions
  function addItem(item: CartItem) {
    items.value.push(item)
  }

  function removeItem(id: string) {
    items.value = items.value.filter((i) => i.id !== id)
  }

  return {
    items: readonly(items),
    total,
    addItem,
    removeItem
  }
}
```

## 7. Pinia Stores

```ts
// File: app.store.ts
export const useAppStore = defineStore("app", () => {
  // State
  const isReady = useState("app-ready", () => true)
  const user = ref<User | null>(null)

  // Getters
  const isLoggedIn = computed(() => !!user.value)

  // Actions
  function setReady(value = true) {
    isReady.value = value
  }

  return {
    isReady,
    user,
    isLoggedIn,
    setReady
  }
})
```

**Naming:**

- File: `<name>.store.ts`
- Function: `use<Name>Store`
- ID: `'<name>'` (chữ thường)

## 8. Import Order

```ts
// 1. Vue/Nuxt
import { ref, computed } from "vue"

// 2. External libraries
import { z } from "zod"

// 3. Internal — shared
import { useAppStore } from "~/shared/stores/app.store"

// 4. Internal — feature
import { homeHighlights } from "../data/home.mock"

// 5. Types (cuối, dùng `type`)
import type { HomeHighlight } from "../types/home"
```

## 9. Vue Component Structure

```vue
<script setup lang="ts">
// 1. Imports
import type { Foo } from "..."

// 2. Props & Emits
const props = defineProps<{ title: string }>()
const emit = defineEmits<{ click: [] }>()

// 3. Composables
const router = useRouter()
const store = useAppStore()

// 4. State
const count = ref(0)

// 5. Computed
const double = computed(() => count.value * 2)

// 6. Functions
function increment() {
  count.value++
}

// 7. Lifecycle
onMounted(() => {})

// 8. Watchers
watch(count, () => {})
</script>

<template>
  <!-- HTML -->
</template>
```

## 10. SSR & Hydration

### ✅ Dùng `useState` cho shared state

```ts
const value = useState("key", () => defaultValue)
```

### ✅ Dùng `<ClientOnly>` cho UI chỉ client

```vue
<ClientOnly>
  <ComponentUsingWindow />
</ClientOnly>
```

### ✅ Check môi trường

```ts
if (import.meta.client) {
  // Chỉ chạy client
}

if (import.meta.server) {
  // Chỉ chạy server
}
```

### ❌ Tránh

```ts
// Hydration mismatch
const random = Math.random()
const time = Date.now()
const width = window.innerWidth // Server không có window
```

## 11. Code Quality

### Giới hạn

- Component: < 300 dòng
- Composable: < 200 dòng
- Function: < 50 dòng
- Page: < 100 dòng

### Complexity

- Tối đa 3 cấp lồng nhau (if/for/while)
- Function chỉ làm 1 việc
- Tên biến rõ nghĩa, tránh viết tắt

### Comments

```ts
// ✅ Giải thích "Tại sao"
// Wait 500ms để tránh API gọi quá nhanh
const debouncedSearch = useDebounceFn(search, 500)

// ❌ Comment thừa
// Set count = 0
const count = ref(0)
```

## 12. Khi nào tạo feature mới?

### ✅ Tạo khi:

- Có business domain rõ ràng
- Có ít nhất 2-3 components
- Có khả năng mở rộng

### ❌ KHÔNG tạo cho:

- 1 component đơn lẻ → `shared/components/`
- 1 utility nhỏ → `shared/utils/`
- 1 composable đơn giản → `shared/composables/`

## 13. Rule of Three

> Code chỉ move vào `shared/` khi dùng ở **3 nơi trở lên**.

Trước khi đưa vào `shared/`, hỏi:

1. Có dùng ở 2+ nơi không?
2. Có thật sự không gắn với business 1 feature không?
3. API có ổn định không?

Nếu **NO** câu nào → giữ ở feature.

## 14. Anti-patterns

### ❌ Page chứa quá nhiều logic

→ Tách vào `features/[name]/composables/`

### ❌ Import chéo feature

```ts
// features/cart/...
import { useAuth } from "~/features/auth/..." // ❌
```

→ Đưa `useAuth` lên `shared/` nếu thật sự cần

### ❌ Component tên quá chung

- `Card.vue` → `AppProductCard.vue`

### ❌ Mọi thứ nhét vào shared

- Code chỉ dùng 1 nơi → để ở feature

## 15. Commit Message

```
<type>(<scope>): <subject>

Types:
- feat:     Tính năng mới
- fix:      Sửa bug
- docs:     Thay đổi docs
- style:    Format code
- refactor: Refactor
- test:     Thêm/sửa test
- chore:    Config, deps...

Examples:
✅ feat(auth): add OTP verification
✅ fix(cart): correct total calculation
✅ docs: update onboarding guide
```

## Tổng kết

> **Code dễ đọc quan trọng hơn code thông minh.**

Áp dụng:

1. **YAGNI** — Đừng over-engineer
2. **DRY** — Nhưng đừng quá sớm
3. **KISS** — Đơn giản nhất có thể
4. **Rule of Three** — Generalize sau 3 lần dùng
