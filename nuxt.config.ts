// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: ["@nuxtjs/tailwindcss"],
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      title: "Cobbler Care",
      titleTemplate: "%s · Cobbler Care",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          key: "description",
          name: "description",
          content:
            "Premium leather restoration in Lagos — shoes, bags, belts, and accessories. Expert craftsmanship, quality materials, and reliable turnaround.",
        },
        { property: "og:site_name", content: "Cobbler Care" },
        { property: "og:type", content: "website" },
        {
          key: "og:title",
          property: "og:title",
          content: "Cobbler Care · Premium Leather Restoration in Lagos",
        },
        {
          key: "og:description",
          property: "og:description",
          content:
            "Restore your leather items with expert care. Shoes, bags, belts, and more — premium restoration with seamless results.",
        },
        { property: "og:image", content: "/assets/hero-shoe.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        {
          key: "twitter:title",
          name: "twitter:title",
          content: "Cobbler Care · Premium Leather Restoration in Lagos",
        },
        {
          key: "twitter:description",
          name: "twitter:description",
          content:
            "Premium leather restoration for shoes, bags, belts, and accessories in Lagos. Crafted with precision and care.",
        },
        { name: "twitter:image", content: "/assets/hero-shoe.jpg" },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "alternate icon", type: "image/x-icon", href: "/favicon.ico" },
      ],
    },
  },
});
