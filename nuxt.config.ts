export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['nuxt-primevue'],
  primevue: {
    options: {
      ripple: true
    }
  },
  ssr: false,
  css: [
    'primevue/resources/themes/saga-blue/theme.css',
    'primevue/resources/primevue.min.css',
    'primeicons/primeicons.css',
    'leaflet/dist/leaflet.css'
  ],
  vite: {
    define: {
      'globalThis.process': {}
    }
  },
  alias: {
    '~types': '/types'
  }
})
