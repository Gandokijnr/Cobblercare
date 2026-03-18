<template>
  <section id="services" class="section-padding leather-texture">
    <div class="container mx-auto">
      <div class="text-center mb-16">
        <span class="inline-block px-4 py-1.5 text-xs font-body uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-sm mb-6">
          Our Services
        </span>
        <h2 class="font-display text-3xl md:text-5xl font-bold mb-4">
          Expert Care for Every <span class="gold-text">Leather Piece</span>
        </h2>
        <p class="font-body text-muted-foreground max-w-xl mx-auto">
          From everyday shoes to designer bags, we restore them all with the same level of precision and care.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-6 lg:gap-8">
        <div
          v-for="service in services"
          :key="service.title"
          class="group bg-card border border-border rounded-sm overflow-hidden hover:border-gold/30 transition-all duration-500"
          :style="{ boxShadow: 'var(--shadow-card)' }"
        >
          <div class="relative h-56 overflow-hidden">
            <img
              :src="service.image"
              :alt="service.title"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          </div>
          <div class="p-6 lg:p-8">
            <h3 class="font-display text-xl font-bold mb-4 flex items-center gap-2">
              <span>{{ service.emoji }}</span> {{ service.title }}
            </h3>
            <ul class="space-y-2.5">
              <li
                v-for="item in service.items"
                :key="item"
                class="flex items-center gap-3 font-body text-sm text-muted-foreground"
              >
                <span class="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const services = [
  {
    title: 'Shoe Restoration',
    emoji: '👞',
    image: '/assets/shoe-restoration.jpg',
    items: ['Sole replacement', 'Heel repair', 'Polishing & refinishing', 'Color restoration', 'Deep cleaning'],
  },
  {
    title: 'Bag Restoration',
    emoji: '👜',
    image: '/assets/bag-restoration.jpg',
    items: ['Leather repair & patching', 'Strap fixing & replacement', 'Color restoration', 'Deep cleaning & conditioning', 'Hardware polishing'],
  },
  {
    title: 'Full Leather Care',
    emoji: '✨',
    image: '/assets/leather-care.jpg',
    items: ['Complete restoration packages', 'Maintenance services', 'Waterproofing treatment', 'Leather conditioning', 'Preventive care plans'],
  },
]
</script>
