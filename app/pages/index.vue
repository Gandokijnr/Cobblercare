<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <TrustBadges />
    <ServicesSection />
    <BeforeAfterSection />
    <WhyChooseUs />
    <ProcessSection />
    <TestimonialsSection />
    <QuoteSection />
    <ConversionSection />
    <FAQSection />
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from "~/components/Navbar.vue";
import HeroSection from "~/components/HeroSection.vue";
import TrustBadges from "~/components/TrustBadges.vue";
import ServicesSection from "~/components/ServicesSection.vue";
import BeforeAfterSection from "~/components/BeforeAfterSection.vue";
import WhyChooseUs from "~/components/WhyChooseUs.vue";
import ProcessSection from "~/components/ProcessSection.vue";
import TestimonialsSection from "~/components/TestimonialsSection.vue";
import QuoteSection from "~/components/QuoteSection.vue";
import ConversionSection from "~/components/ConversionSection.vue";
import FAQSection from "~/components/FAQSection.vue";
import Footer from "~/components/Footer.vue";
</script>
