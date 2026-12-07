// https://nuxt.com/docs/api/configuration/nuxt-config

// The build-time mount point. Defaults to the legacy `/v1/` path; a subdomain
// deployment sets NUXT_APP_BASE_URL=/ so the app sits at the host root.
const baseURL = (process.env.NUXT_APP_BASE_URL || '/v1/').replace(/\/?$/, '/')

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/color-mode'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      // Absolute site origin, no trailing slash. NUXT_PUBLIC_SITE_URL overrides.
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://merit.edu.my',
    },
  },
  app: {
    baseURL,
    head: {
      title: 'Merit Skills Academy | F&B and Computer Systems Training, Skudai',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'JPK-accredited training centre L02145 in Skudai, Johor. F&B service, supervision, computer systems and PPA-PPT assessment.',
        },
        { name: 'theme-color', content: '#FAF6EF' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: `${baseURL}images/brand/favicon-32.png` },
        { rel: 'apple-touch-icon', href: `${baseURL}images/brand/apple-touch-icon.png` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=Work+Sans:wght@400;500&display=swap',
        },
      ],
    },
  },
  colorMode: {
    classSuffix: '',
    preference: 'light',
    fallback: 'light',
    storageKey: 'nuxt-color-mode',
  },
  tailwindcss: {
    config: {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            paper: '#FAF6EF',
            ink: '#151A1E',
            deep: '#2A1814',
            clay: '#D5C2B2',
            orange: {
              DEFAULT: '#F05822',
              strong: '#C2461B',
            },
            merit: {
              orange: '#F05822',
              blue: '#151A1E',
              light: '#FAF6EF',
              accent: '#F05822',
            },
          },
          fontFamily: {
            sans: ['Archivo', 'system-ui', 'sans-serif'],
            heading: ['Fraunces', 'Georgia', 'serif'],
            brand: ['Archivo', 'sans-serif'],
            'nav-a': ['Archivo', 'sans-serif'],
            'nav-b': ['Archivo', 'sans-serif'],
            'nav-c': ['Archivo', 'sans-serif'],
            'nav-d': ['Archivo', 'sans-serif'],
            'nav-e': ['Archivo', 'sans-serif'],
            'nav-f': ['Archivo', 'sans-serif'],
          },
        },
      },
    },
  },
})



