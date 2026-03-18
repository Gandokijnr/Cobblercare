<template>
  <AccordionRoot v-bind="attrs" :class="classes">
    <slot />
  </AccordionRoot>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { AccordionRoot } from 'radix-vue'
import { cn } from '~/lib/utils'

const attrs = useAttrs()

const classes = computed(() => cn('w-full', attrs.class as string))
</script>
