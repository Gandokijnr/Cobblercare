<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border"
  >
    <div class="container mx-auto flex items-center justify-between py-4">
      <a
        href="#"
        class="font-display text-xl md:text-2xl font-bold tracking-wide"
      >
        <span class="gold-text">Cobbler</span>
        <span class="text-foreground"> Care</span>
      </a>

      <div class="hidden md:flex items-center gap-8">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-sm font-body text-muted-foreground hover:text-gold transition-colors duration-300 tracking-wide uppercase"
        >
          {{ link.label }}
        </a>
      </div>

      <div class="hidden md:flex items-center gap-3">
        <a
          href="https://wa.me/2348174588033"
          target="_blank"
          rel="noopener noreferrer"
          class="px-5 py-2.5 text-sm font-body font-semibold bg-primary text-primary-foreground rounded-sm hover:opacity-90 transition-opacity tracking-wide"
        >
          Book a Repair
        </a>
      </div>

      <button
        class="md:hidden text-foreground"
        @click="isOpen = !isOpen"
        aria-label="Toggle menu"
      >
        <X v-if="isOpen" :size="24" />
        <Menu v-else :size="24" />
      </button>
    </div>

    <div
      v-if="isOpen"
      v-motion
      :initial="{ opacity: 0, height: 0 }"
      :enter="{ opacity: 1, height: 'auto' }"
      :leave="{ opacity: 0, height: 0 }"
      class="md:hidden bg-background border-t border-border overflow-hidden"
    >
      <div class="container mx-auto py-6 flex flex-col gap-4">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-sm font-body text-muted-foreground hover:text-gold py-2 tracking-wide uppercase"
          @click="isOpen = false"
        >
          {{ link.label }}
        </a>
        <a
          href="https://wa.me/2348174588033"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-2 px-5 py-3 text-sm font-body font-semibold bg-primary text-primary-foreground rounded-sm text-center tracking-wide"
        >
          Book a Repair
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Menu, X } from "lucide-vue-next";

const isOpen = ref(false);

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Transformations", href: "#before-after" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];
</script>
