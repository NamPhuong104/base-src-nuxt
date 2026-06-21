<script setup lang="ts">
import { homeHighlights } from "../data/home.mock"
</script>

<template>
  <section class="mt-12">
    <AppSectionTitle title="Cấu trúc này cho bạn điều gì?" description="Đây là vài điểm chính để người mới đọc source không bị lạc." />

    <div class="grid gap-4 md:grid-cols-3">
      <article v-for="item in homeHighlights" :key="item.title" class="rounded-xl border bg-white p-5 shadow-sm">
        <p class="mb-3 text-xs font-medium uppercase tracking-wide text-blue-600">
          {{ item.tag }}
        </p>
        <h3 class="text-lg font-semibold">
          {{ item.title }}
        </h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">
          {{ item.description }}
        </p>
      </article>
    </div>
  </section>
</template>
