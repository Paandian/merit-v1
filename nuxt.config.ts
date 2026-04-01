// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/color-mode'],
  app: {
    baseURL: '/v1/',
    head: {
      title: 'Merit Skills Academy | Excellence in TVET & RPEL Malaysia',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Merit Skills Academy is a premier TVET training provider in Malaysia, specializing in RPEL/PPT certification and SLaPB courses. Transform your experience into SKM.' },
        { name: 'keywords', content: 'TVET Malaysia, SKM certification, RPEL Malaysia, PPT certification, Merit Skills Academy, Skudai training center, vocational training' },
        { property: 'og:title', content: 'Merit Skills Academy | Excellence in TVET & RPEL' },
        { property: 'og:description', content: 'Transform your professional experience into a recognized SKM certification. Premier TVET excellence in Johor.' },
        { property: 'og:image', content: '/images/hero-right.png' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Merit Skills Academy | TVET & RPEL Excellence' },
        { name: 'twitter:description', content: 'Transform your skills into recognized SKM credentials. Join Malaysia\'s leading TVET academy.' },
        { name: 'theme-color', content: '#1E3A8A' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/logo.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Open+Sans:wght@400;500;600&family=Raleway:wght@500;600;700&family=Oswald:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&family=Montserrat:wght@400;500;600;700&family=Lora:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap' }
      ]
    }
  },
  colorMode: {
    classSuffix: '',
    preference: 'light',
    fallback: 'light',
    storageKey: 'nuxt-color-mode'
  },
  tailwindcss: {
    config: {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            merit: {
              orange: '#F05822',
              blue: '#1E3A8A',
              light: '#EFF6FF',
              accent: '#3B82F6'
            }
          },
          fontFamily: {
            sans: ['"Open Sans"', 'sans-serif'],
            heading: ['Poppins', 'sans-serif'],
            brand: ['"Playfair Display"', 'serif'],
            'nav-a': ['Raleway', 'sans-serif'],
            'nav-b': ['Oswald', 'sans-serif'],
            'nav-c': ['"Playfair Display"', 'serif'],
            'nav-d': ['Montserrat', 'sans-serif'],
            'nav-e': ['Lora', 'serif'],
            'nav-f': ['Inter', 'sans-serif'],
          }
        }
      }
    }
  }
})
