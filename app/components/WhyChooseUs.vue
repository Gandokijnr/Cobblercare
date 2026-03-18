<template>
  <section id="why-us" class="section-padding leather-texture">
    <div class="container mx-auto">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span class="inline-block px-4 py-1.5 text-xs font-body uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-sm mb-6">
            Why Cobbler Care
          </span>
          <h2 class="font-display text-3xl md:text-5xl font-bold mb-6">
            Not Just Repair. <br />
            <span class="gold-text">Restoration.</span>
          </h2>
          <p class="font-body text-muted-foreground leading-relaxed mb-8 max-w-md">
            There's a difference between fixing something and restoring it to its former glory. We deliver the latter — every single time.
          </p>
          <div class="divider-gold w-24" />
        </div>

        <div class="grid sm:grid-cols-2 gap-6">
          <div
            v-for="reason in reasons"
            :key="reason.title"
            class="p-6 bg-card border border-border rounded-sm hover:border-gold/20 transition-colors duration-300"
          >
            <div class="text-gold mb-4 text-lg font-bold">◆</div>
            <h3 class="font-display text-base font-semibold mb-2">{{ reason.title }}</h3>
            <p class="font-body text-sm text-muted-foreground leading-relaxed">{{ reason.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const reasons = [
  {
    title: 'Leather Specialists',
    desc: "We don't do general repairs. Leather restoration is all we do — and we do it better than anyone.",
  },
  {
    title: 'Attention to Detail',
    desc: 'Every stitch, every polish, every colour match is handled with meticulous precision.',
  },
  {
    title: 'Premium Materials',
    desc: 'We use only high-quality dyes, conditioners, and adhesives that protect and enhance your leather.',
  },
  {
    title: 'Trusted with Valuables',
    desc: 'Clients trust us with designer bags and premium footwear. Your items are in safe hands.',
  },
]
</script>
