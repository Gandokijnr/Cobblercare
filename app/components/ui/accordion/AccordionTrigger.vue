<template>
  <AccordionHeader class="flex">
    <AccordionTrigger v-bind="attrs" :class="classes">
      <slot />
    </AccordionTrigger>
  </AccordionHeader>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { AccordionHeader, AccordionTrigger } from 'radix-vue'
import { cn } from '~/lib/utils'

const attrs = useAttrs()

const classes = computed(() =>
  cn(
    'flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180',
    attrs.class as string,
  ),
)
</script>
