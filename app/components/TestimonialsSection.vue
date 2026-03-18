<template>
  <section id="testimonials" class="section-padding leather-texture">
    <div class="container mx-auto">
      <div class="text-center mb-16">
        <span class="inline-block px-4 py-1.5 text-xs font-body uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-sm mb-6">
          Client Stories
        </span>
        <h2 class="font-display text-3xl md:text-5xl font-bold mb-4">
          Words from Those <span class="gold-text">We've Served</span>
        </h2>
      </div>

      <div class="grid md:grid-cols-2 gap-6 lg:gap-8">
        <div
          v-for="t in testimonials"
          :key="t.name"
          class="p-8 bg-card border border-border rounded-sm relative"
        >
          <div class="text-gold/10 absolute top-6 right-6 text-3xl font-bold">“</div>
          <div class="flex gap-1 mb-4">
            <span v-for="j in t.stars" :key="j" class="text-gold text-xs">★</span>
          </div>
          <p class="font-body text-foreground leading-relaxed mb-6">"{{ t.text }}"</p>
          <div>
            <p class="font-display text-sm font-semibold">{{ t.name }}</p>
            <p class="font-body text-xs text-muted-foreground">{{ t.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const testimonials = [
  {
    name: 'Adaeze O.',
    role: 'Fashion Designer',
    text: 'I thought my Gucci bag was beyond saving. Cobbler Care proved me wrong — it looks brand new! Worth every naira.',
    stars: 5,
  },
  {
    name: 'Emeka C.',
    role: 'Banking Executive',
    text: "My favourite Church's shoes needed serious work. The team restored them beautifully. I've been a loyal customer since.",
    stars: 5,
  },
  {
    name: 'Funke A.',
    role: 'Entrepreneur',
    text: 'Professional, transparent pricing, and incredible results. I now bring all my leather items here for regular maintenance.',
    stars: 5,
  },
  {
    name: 'Tunde B.',
    role: 'Lawyer',
    text: "I was about to replace my leather briefcase. Cobbler Care saved me the cost and delivered a result I couldn't believe.",
    stars: 5,
  },
]
</script>
