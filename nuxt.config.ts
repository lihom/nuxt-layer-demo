// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  extends: [
    './layers/base',
    './layers/theme'
  ],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  storybook: {
    devtools: false 
  },
  experimental: {
    appManifest: false,
  }
})
