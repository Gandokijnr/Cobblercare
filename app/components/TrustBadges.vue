<template>
  <section class="relative py-16 md:py-20 border-y border-border">
    <div class="container mx-auto">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        <div
          v-for="(badge, i) in badges"
          :key="badge.label"
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :visible-once="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: i * 0.1 },
          }"
          class="flex flex-col items-center text-center gap-3"
        >
          <div
            class="w-12 h-12 rounded-sm flex items-center justify-center border border-gold/20 bg-gold/5"
          >
            <component :is="badge.icon" :size="22" class="text-gold" />
          </div>
          <div>
            <p class="font-display text-sm font-semibold text-foreground">
              {{ badge.label }}
            </p>
            <p class="font-body text-xs text-muted-foreground mt-1">
              {{ badge.desc }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Award, Shield, Clock, Star } from "lucide-vue-next";

const badges = [
  { icon: Award, label: "Premium Craftsmanship", desc: "Skilled artisan work" },
  {
    icon: Shield,
    label: "Quality Materials",
    desc: "Only the finest products",
  },
  { icon: Clock, label: "Reliable Turnaround", desc: "On time, every time" },
  { icon: Star, label: "Trusted by Hundreds", desc: "5-star client reviews" },
];
</script>
