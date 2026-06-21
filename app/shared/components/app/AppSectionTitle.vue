<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <div class="mb-6">
    <h2 class="text-2xl font-semibold tracking-tight">
      {{ title }}
    </h2>
    <p v-if="description" class="mt-2 text-sm text-slate-500">
      {{ description }}
    </p>
  </div>
</template>
