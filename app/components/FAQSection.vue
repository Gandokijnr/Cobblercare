<template>
  <section id="faq" class="section-padding">
    <div class="container mx-auto max-w-2xl">
      <div class="text-center mb-12">
        <span
          class="inline-block px-4 py-1.5 text-xs font-body uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-sm mb-6"
        >
          FAQ
        </span>
        <h2 class="font-display text-3xl md:text-5xl font-bold mb-4">
          Got <span class="gold-text">Questions?</span>
        </h2>
      </div>

      <div class="space-y-3">
        <div
          v-for="(faq, i) in faqs"
          :key="i"
          class="bg-card border border-border rounded-sm px-6"
          :class="openIndex === i ? 'border-gold/20' : ''"
        >
          <button
            type="button"
            class="w-full text-left font-display text-sm md:text-base font-semibold text-foreground hover:text-gold transition-colors py-5"
            @click="toggle(i)"
          >
            {{ faq.q }}
          </button>
          <div
            v-if="openIndex === i"
            class="font-body text-sm text-muted-foreground pb-5 leading-relaxed"
          >
            {{ faq.a }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";

const faqs = [
  {
    q: "How much does leather restoration cost?",
    a: "Pricing depends on the item type, damage level, and services required. We provide a free assessment and honest quote before any work begins no surprises.",
  },
  {
    q: "How long does the restoration process take?",
    a: "Most items are completed within 14 days business days. But Express Service can only take 3-4 days. Complex restorations may take longer. We'll give you a clear timeline with your quote.",
  },
  {
    q: "Can you restore heavily damaged leather?",
    a: "In most cases, yes. We've restored items that clients thought were beyond saving. Bring it in for an assessment and let us surprise you.",
  },
  {
    q: "Do you work on designer/luxury items?",
    a: "Absolutely. We regularly handle premium brands and designer items with the specialized care they deserve.",
  },
  {
    q: "Will the restoration look natural?",
    a: "We pride ourselves on seamless results. Our color matching and finishing techniques ensure your item looks as close to original as possible.",
  },
  {
    q: "Do you offer pickup and delivery?",
    a: "Yes, we can arrange pickup and delivery within Lagos. Contact us on WhatsApp to schedule.",
  },
];

const openIndex = ref<number | null>(null);

function toggle(i: number) {
  openIndex.value = openIndex.value === i ? null : i;
}
</script>
