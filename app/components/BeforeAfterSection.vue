<template>
  <section id="before-after" class="section-padding">
    <div class="container mx-auto">
      <div class="text-center mb-16">
        <span class="inline-block px-4 py-1.5 text-xs font-body uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-sm mb-6">
          Transformations
        </span>
        <h2 class="font-display text-3xl md:text-5xl font-bold mb-4">
          See the <span class="gold-text">Difference</span>
        </h2>
        <p class="font-body text-muted-foreground max-w-xl mx-auto">
          Drag the slider to see our restoration results. Yes — it's the same item.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div v-for="(item, index) in transformations" :key="item.title">
          <div class="relative overflow-hidden rounded-sm border border-border aspect-square">
            <img
              :src="item.image"
              :alt="`${item.title} - After`"
              class="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />

            <div
              class="absolute inset-0 overflow-hidden"
              :style="{ width: `${activeSlider[index]}%` }"
            >
              <img
                :src="item.image"
                :alt="`${item.title} - Before`"
                class="absolute inset-0 w-full h-full object-cover grayscale brightness-75 contrast-110"
                :style="{ width: `${100 / (activeSlider[index] / 100)}%`, maxWidth: 'none' }"
                loading="lazy"
              />
            </div>

            <div
              class="absolute top-0 bottom-0 w-0.5 bg-gold z-10"
              :style="{ left: `${activeSlider[index]}%` }"
            >
              <div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-2 border-gold bg-background/80 backdrop-blur flex items-center justify-center">
                <span class="text-gold text-xs font-bold">↔</span>
              </div>
            </div>

            <div class="absolute top-4 left-4 px-3 py-1 bg-background/80 backdrop-blur rounded-sm z-10">
              <span class="text-xs font-body font-semibold uppercase tracking-wider text-muted-foreground">Before</span>
            </div>
            <div class="absolute top-4 right-4 px-3 py-1 bg-background/80 backdrop-blur rounded-sm z-10">
              <span class="text-xs font-body font-semibold uppercase tracking-wider text-gold">After</span>
            </div>

            <input
              type="range"
              min="5"
              max="95"
              :value="activeSlider[index]"
              class="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              aria-label="Before and after comparison slider"
              @input="(e) => handleSlider(index, e)"
            />
          </div>
          <div class="mt-4">
            <h3 class="font-display text-lg font-semibold">{{ item.title }}</h3>
            <p class="font-body text-sm text-muted-foreground mt-1">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const transformations = [
  {
    title: 'Leather Shoe Restoration',
    image: '/assets/before-after-shoe.jpg',
    description: 'Scuffed and worn Oxford shoes brought back to showroom condition',
  },
  {
    title: 'Designer Bag Revival',
    image: '/assets/before-after-bag.jpg',
    description: 'Damaged leather handbag fully restored to its original glory',
  },
]

const activeSlider = ref<number[]>([50, 50])

function handleSlider(index: number, e: Event) {
  const target = e.target as HTMLInputElement
  const newValues = [...activeSlider.value]
  newValues[index] = Number(target.value)
  activeSlider.value = newValues
}
</script>
