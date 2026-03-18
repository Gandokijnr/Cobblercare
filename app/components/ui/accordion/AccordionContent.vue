<template>
  <AccordionContent v-bind="attrs" :class="classes">
    <div class="pb-4 pt-0">
      <slot />
    </div>
  </AccordionContent>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { AccordionContent } from 'radix-vue'
import { cn } from '~/lib/utils'

const attrs = useAttrs()

const classes = computed(() => cn('overflow-hidden text-sm', attrs.class as string))
</script>
