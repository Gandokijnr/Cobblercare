<template>
  <footer class="border-t border-border bg-card">
    <div class="container mx-auto py-16 px-4 md:px-8">
      <div class="grid md:grid-cols-4 gap-10">
        <div class="md:col-span-1">
          <h3 class="font-display text-xl font-bold mb-3">
            <span class="gold-text">Cobbler</span> Care
          </h3>
          <p class="font-body text-sm text-muted-foreground leading-relaxed">
            Premium leather restoration for shoes, bags, and accessories. Based
            in Lagos, Nigeria.
          </p>
        </div>

        <div>
          <h4
            class="font-display text-sm font-semibold mb-4 uppercase tracking-wider text-gold"
          >
            Services
          </h4>
          <ul class="space-y-2.5 font-body text-sm text-muted-foreground">
            <li>Shoe Restoration</li>
            <li>Bag Restoration</li>
            <li>Leather Repair</li>
            <li>Color Restoration</li>
            <li>Maintenance Plans</li>
          </ul>
        </div>

        <div>
          <h4
            class="font-display text-sm font-semibold mb-4 uppercase tracking-wider text-gold"
          >
            Contact
          </h4>
          <ul class="space-y-3 font-body text-sm text-muted-foreground">
            <li class="flex items-center gap-2">
              <span class="text-gold text-xs">☎</span>
              <a
                href="tel:+2348174588033"
                class="hover:text-foreground transition-colors"
                >+234 817 458 8033</a
              >
            </li>
            <li class="flex items-center gap-2">
              <span class="text-gold text-xs">✉</span>
              <a
                href="mailto:info@cobblercare.ng"
                class="hover:text-foreground transition-colors"
                >info@cobblercare.ng</a
              >
            </li>
            <li class="flex items-start gap-2">
              <span class="text-gold text-xs mt-0.5">⌂</span>
              <span
                >61 Adekunle Banjo Ave, Ikosi Ketu, Lagos 105102, Lagos</span
              >
            </li>
          </ul>
        </div>

        <div>
          <h4
            class="font-display text-sm font-semibold mb-4 uppercase tracking-wider text-gold"
          >
            Follow Us
          </h4>
          <div class="flex gap-3">
            <a
              href="#"
              class="w-10 h-10 rounded-sm border border-border flex items-center justify-center hover:border-gold/30 transition-colors"
              aria-label="Instagram"
            >
              <span class="text-muted-foreground text-xs">IG</span>
            </a>
            <a
              href="#"
              class="w-10 h-10 rounded-sm border border-border flex items-center justify-center hover:border-gold/30 transition-colors"
              aria-label="Facebook"
            >
              <span class="text-muted-foreground text-xs">FB</span>
            </a>
          </div>
          <div class="mt-6">
            <p
              class="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2"
            >
              Service Areas
            </p>
            <p class="font-body text-sm text-muted-foreground">
              Lagos · Abuja · Port Harcourt
            </p>
          </div>
        </div>
      </div>

      <div class="divider-gold mt-12 mb-6" />
      <p class="font-body text-xs text-muted-foreground text-center">
        © {{ year }} Cobbler Care Limited. All rights reserved.
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
</script>
