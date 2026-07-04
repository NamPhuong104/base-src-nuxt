<script lang="ts" setup>
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon, XIcon } from "@lucide/vue"

import type { ToasterProps } from "vue-sonner"
import { Toaster as Sonner } from "vue-sonner"
import { cn } from "@/shared/utils/utils"

const props = defineProps<ToasterProps>()
</script>

<template>
  <Sonner
    v-bind="props"
    :class="cn('toaster group', props.class)"
    :style="{
      '--normal-bg': 'hsl(var(--popover))',
      '--normal-text': 'hsl(var(--popover-foreground))',
      '--normal-border': 'hsl(var(--border))',
      '--border-radius': 'var(--radius)',
      '--success-bg': 'hsl(var(--success))',
      '--success-text': 'hsl(var(--success-foreground))',
      '--success-border': 'hsl(var(--success) / 0.3)',
      '--error-bg': 'hsl(var(--destructive))',
      '--error-text': 'hsl(var(--destructive-foreground))',
      '--error-border': 'hsl(var(--destructive) / 0.3)',
      '--warning-bg': 'hsl(var(--warning))',
      '--warning-text': 'hsl(var(--warning-foreground))',
      '--warning-border': 'hsl(var(--warning) / 0.3)',
      '--info-bg': 'hsl(var(--popover))',
      '--info-text': 'hsl(var(--popover-foreground))'
    }"
    :toast-options="{
      classes: {
        toast: 'group toast !bg-popover !text-popover-foreground !border-border !shadow-lg !rounded-xl border',
        title: '!font-semibold !text-sm',
        description: '!text-muted-foreground !text-xs',
        actionButton: '!bg-primary !text-primary-foreground !rounded-md !text-xs !font-medium',
        cancelButton: '!bg-muted !text-muted-foreground !rounded-md',
        closeButton: '!bg-background !border-border !text-foreground hover:!bg-muted',
        ...(props.toastOptions?.classes ?? {})
      },
      ...props.toastOptions
    }"
  >
    <template #success-icon>
      <CircleCheckIcon class="size-4" />
    </template>
    <template #info-icon>
      <InfoIcon class="size-4" />
    </template>
    <template #warning-icon>
      <TriangleAlertIcon class="size-4" />
    </template>
    <template #error-icon>
      <OctagonXIcon class="size-4" />
    </template>
    <template #loading-icon>
      <Loader2Icon class="size-4 animate-spin" />
    </template>
    <template #close-icon>
      <XIcon class="size-4" />
    </template>
  </Sonner>
</template>
