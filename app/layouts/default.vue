<script setup lang="ts">
import { Toaster } from "~/shared/components/ui/sonner"
import "vue-sonner/style.css"
</script>

<template>
  <div class="min-h-screen bg-white">
    <AppHeader />

    <main class="mx-auto max-w-6xl px-4 py-10">
      <slot />
    </main>

    <AppFooter />

    <Toaster position="top-center" :closeButton="true" closeButtonPosition="top-right" :expand="false" theme="system" />
  </div>
</template>
