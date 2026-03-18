<template>
  <section id="quote" class="section-padding">
    <div class="container mx-auto max-w-2xl">
      <div class="text-center mb-12">
        <span
          class="inline-block px-4 py-1.5 text-xs font-body uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-sm mb-6"
        >
          Get a Quote
        </span>
        <h2 class="font-display text-3xl md:text-5xl font-bold mb-4">
          Get a Quick Quote <span class="gold-text">in Minutes</span>
        </h2>
        <p class="font-body text-muted-foreground">
          Tell us about your item and we'll provide an honest assessment and
          price.
        </p>
      </div>

      <div
        v-if="submitted"
        class="text-center p-12 bg-card border border-gold/20 rounded-sm"
      >
        <p class="font-display text-2xl font-bold mb-2 gold-text">Thank You!</p>
        <p class="font-body text-muted-foreground">
          We're redirecting you to WhatsApp to complete your request.
        </p>
      </div>

      <form
        v-else
        class="p-8 md:p-10 bg-card border border-border rounded-sm space-y-6"
        @submit.prevent="handleSubmit"
      >
        <div class="grid sm:grid-cols-2 gap-6">
          <div>
            <label
              class="block font-body text-xs uppercase tracking-wider text-muted-foreground mb-2"
              >Your Name</label
            >
            <input
              v-model="formData.name"
              type="text"
              required
              class="w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="Enter your name here"
            />
          </div>
          <div>
            <label
              class="block font-body text-xs uppercase tracking-wider text-muted-foreground mb-2"
              >Phone Number</label
            >
            <input
              v-model="formData.phone"
              type="tel"
              required
              class="w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="+234 800 000 0000"
            />
          </div>
        </div>

        <div>
          <label
            class="block font-body text-xs uppercase tracking-wider text-muted-foreground mb-2"
            >Item Type</label
          >
          <select
            v-model="formData.item"
            required
            class="w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-gold/50 transition-colors"
          >
            <option value="">Select an item type</option>
            <option value="shoes">Shoes</option>
            <option value="bag">Bag / Handbag</option>
            <option value="belt">Belt</option>
            <option value="jacket">Leather Jacket</option>
            <option value="other">Other Leather Item</option>
          </select>
        </div>

        <div>
          <label
            class="block font-body text-xs uppercase tracking-wider text-muted-foreground mb-2"
            >Describe the Issue</label
          >
          <textarea
            v-model="formData.details"
            rows="3"
            class="w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors resize-none"
            placeholder="e.g. Scuffed sole, faded colour, broken strap..."
          />
        </div>

        <button
          type="submit"
          class="w-full flex items-center justify-center gap-2 px-8 py-4 font-body font-semibold text-sm tracking-wide bg-primary text-primary-foreground rounded-sm hover:opacity-90 transition-all duration-300 gold-glow"
        >
          Get My Quote via WhatsApp
        </button>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";

const formData = reactive({ name: "", phone: "", item: "", details: "" });
const submitted = ref(false);

function handleSubmit() {
  const message = `Hi, I'm ${formData.name}. I'd like a quote for ${formData.item} restoration. Details: ${formData.details}. Phone: ${formData.phone}`;
  window.open(
    `https://wa.me/2348174588033?text=${encodeURIComponent(message)}`,
    "_blank",
  );
  submitted.value = true;
}
</script>
