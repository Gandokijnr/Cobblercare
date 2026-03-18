<template>
  <section class="relative min-h-screen flex items-center overflow-hidden">
    <div class="absolute inset-0">
      <img
        src="/assets/hero-shoe.jpg"
        alt="Expert leather shoe restoration craftsmanship"
        class="w-full h-full object-cover"
        loading="eager"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30"
      />
    </div>

    <div class="relative container mx-auto pt-32 pb-20 md:pt-40 md:pb-32">
      <div class="max-w-2xl">
        <div class="mb-6">
          <span
            class="inline-block px-4 py-1.5 text-xs font-body uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-sm"
          >
            Premium Leather Restoration
          </span>
        </div>

        <h1
          class="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
        >
          Restore Your Leather.
          <span class="gold-text">Elevate Your Style.</span>
        </h1>

        <p
          class="font-body text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-lg"
        >
          Expert restoration for shoes, bags, and leather accessories — crafted
          with precision and care.
        </p>

        <div class="flex flex-col sm:flex-row gap-4">
          <a
            href="#quote"
            class="inline-flex items-center justify-center px-8 py-4 font-body font-semibold text-sm tracking-wide bg-primary text-primary-foreground rounded-sm hover:opacity-90 transition-all duration-300 gold-glow"
          >
            Book a Repair
          </a>
          <a
            href="https://wa.me/2348174588033"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 px-8 py-4 font-body font-semibold text-sm tracking-wide border border-gold/30 text-foreground rounded-sm hover:border-gold/60 hover:bg-gold/5 transition-all duration-300"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
