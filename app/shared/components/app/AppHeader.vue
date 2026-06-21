<script setup lang="ts">
import { storeToRefs } from "pinia"

const config = useRuntimeConfig()
const appStore = useAppStore()
const { isReady } = storeToRefs(appStore)
</script>

<template>
  <header class="border-b bg-white">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
      <div>
        <p class="text-lg font-semibold">
          {{ config.public.appName }}
        </p>
        <p class="text-xs text-slate-500">Simple feature-based starter</p>
      </div>

      <div class="rounded-full border px-3 py-1 text-xs">
        <span class="font-medium">
          {{ isReady ? "App ready" : "Booting..." }}
        </span>
      </div>
    </div>
  </header>
</template>
