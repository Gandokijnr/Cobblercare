<template>
  <section id="process" class="section-padding">
    <div class="container mx-auto">
      <div class="text-center mb-16">
        <span class="inline-block px-4 py-1.5 text-xs font-body uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-sm mb-6">
          How It Works
        </span>
        <h2 class="font-display text-3xl md:text-5xl font-bold mb-4">
          Simple. <span class="gold-text">Seamless.</span> Done.
        </h2>
        <p class="font-body text-muted-foreground max-w-xl mx-auto">
          We've made the process as easy as possible — so you can focus on the things that matter.
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="step in steps"
          :key="step.step"
          class="relative p-8 bg-card border border-border rounded-sm text-center group hover:border-gold/20 transition-all duration-300"
        >
          <span class="font-display text-5xl font-bold text-gold/10 absolute top-4 right-4">
            {{ step.step }}
          </span>
          <div class="w-14 h-14 rounded-sm mx-auto mb-5 flex items-center justify-center border border-gold/20 bg-gold/5 group-hover:bg-gold/10 transition-colors">
            <span class="text-gold font-bold">+</span>
          </div>
          <h3 class="font-display text-lg font-semibold mb-2">{{ step.title }}</h3>
          <p class="font-body text-sm text-muted-foreground leading-relaxed">{{ step.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  { step: '01', title: 'Bring or Send', desc: 'Drop off your item or arrange a pickup — we make it easy.' },
  { step: '02', title: 'Assessment & Quote', desc: 'We inspect your item and provide a clear, honest quote.' },
  { step: '03', title: 'Expert Restoration', desc: 'Our artisans get to work restoring your leather with precision.' },
  { step: '04', title: 'Like New Again', desc: 'Receive your item looking and feeling brand new.' },
]
</script>
