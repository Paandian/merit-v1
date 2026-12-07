<script setup>
import { legacyTranslations } from '~/data/legacy-translations'

const colorMode = useColorMode()
const route = useRoute()
const locale = ref('en')
const isEditorial = computed(() => route.query.theme === 'editorial')
const isAboard = computed(() => !isEditorial.value)

const t = (key) => legacyTranslations[locale.value]?.[key] || key

const toggleLocale = () => {
  locale.value = locale.value === 'en' ? 'bm' : 'en'
}

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

onMounted(() => {
  const saved = localStorage.getItem('merit-locale')
  if (saved === 'en' || saved === 'bm') {
    locale.value = saved
  }
  document.documentElement.lang = locale.value === 'bm' ? 'ms' : 'en'
})

watch(locale, (value) => {
  if (process.client) {
    localStorage.setItem('merit-locale', value)
    document.documentElement.lang = value === 'bm' ? 'ms' : 'en'
  }
})

useHead({
  htmlAttrs: {
    lang: computed(() => (locale.value === 'bm' ? 'ms' : 'en')),
  },
  link: [
    {
      rel: 'canonical',
      href: computed(() => `https://merit.edu.my${route.path}`),
    },
  ],
  meta: computed(() =>
    isEditorial.value
      ? [{ name: 'robots', content: 'noindex, nofollow' }]
      : [],
  ),
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        name: 'Merit Skills Academy Sdn Bhd',
        alternateName: 'Pusat Bertauliah JPK L02145',
        url: 'https://merit.edu.my/v1/',
        logo: 'https://merit.edu.my/v1/images/brand/merit-logo-full.png',
        foundingDate: '2003',
        telephone: '+6075627290',
        email: 'operation@merit.edu.my',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'No. 36A & 38A, Jalan Pulai 22, Taman Pulai Utama',
          addressLocality: 'Skudai',
          addressRegion: 'Johor',
          postalCode: '81300',
          addressCountry: 'MY',
        },
        sameAs: ['https://www.facebook.com/meritskills'],
      }),
    },
  ],
})

useSeoMeta({
  title: 'Merit Skills Academy | F&B and Computer Systems Training, Skudai',
  description:
    'JPK-accredited training centre L02145 in Skudai, Johor. F&B service, supervision, computer systems and PPA-PPT assessment.',
  ogTitle: 'Merit Skills Academy | Real skills. National recognition.',
  ogDescription:
    'F&B service, supervision and computer systems training in Skudai, Johor. JPK Centre L02145. PPA-PPT assessment for experienced workers.',
  ogImage: 'https://merit.edu.my/v1/images/site/hero-student.jpg',
  ogUrl: computed(() => `https://merit.edu.my${route.path}`),
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Merit Skills Academy | Real skills. National recognition.',
  twitterDescription:
    'JPK-accredited training centre L02145 in Skudai, Johor. F&B, computer systems and PPA-PPT assessment.',
  twitterImage: 'https://merit.edu.my/v1/images/site/hero-student.jpg',
})

provide('t', t)
provide('locale', locale)
provide('toggleLocale', toggleLocale)
provide('toggleTheme', toggleTheme)
</script>

<template>
  <div class="app-shell" :class="{ 'theme-aboard': isAboard }">
    <a class="skip-link" href="#main">Skip to content</a>
    <AppTopBar />
    <AppHeader />
    <main id="main">
      <NuxtPage />
    </main>
    <AppFooter />
    <AppScrollTop />
  </div>
</template>

