// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/supabase'],
  supabase: {
    url: process.env.NUXT_SUPABASE_URL || '',
    key: process.env.NUXT_SUPABASE_KEY || '',
    serviceKey: process.env.NUXT_SUPABASE_SECRET_KEY || '',
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      exclude: ['/login', '/register', '/', '/menu', '/gallery', '/about', '/contact', '/reviews', '/reservation', '/order'],
    },
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      (await import('@tailwindcss/vite')).default()
    ]
  },
  runtimeConfig: {
    stripeSecretKey: process.env.STRIPE_SECRET_KEY || '',
    stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET || '',
    public: {
      stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY || '',
    },
  },
})
