import tailwindcss from "@tailwindcss/vite"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: ["shadcn-nuxt", "@pinia/nuxt", "@vee-validate/nuxt", "@vueuse/nuxt", "@nuxt/image", "vue-sonner/nuxt"],

  css: ["~/assets/css/main.css"],

  // Auto-import components theo cấu trúc feature-based
  components: [
    {
      path: "~/shared/components/app",
      prefix: "App"
    },
    {
      path: "~/shared/components/ui",
      prefix: "",
      pathPrefix: false
    },
    {
      path: "~/features",
      pattern: "**/components/**/*.vue",
      pathPrefix: false
    }
  ],

  // Auto-import composables, stores, validators
  imports: {
    dirs: ["shared/composables", "shared/stores", "shared/validators", "features/*/composables", "features/*/stores"]
  },

  // Runtime config
  // runtimeConfig: {
  //   public: {
  //     appName: process.env.NUXT_PUBLIC_APP_NAME || "Base Src Nuxt"
  //   }
  // },

  shadcn: {
    prefix: "",
    componentDir: "./app/shared/components/ui"
  },

  // TypeScript strict
  typescript: {
    strict: true
  },

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ["zod", "@vee-validate/zod", "class-variance-authority", "clsx", "tailwind-merge", "reka-ui"]
    }
  }
})
