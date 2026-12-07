<script setup>
const content = useSiteContent()
const locale = inject('locale')
const toggleLocale = inject('toggleLocale')
const colorMode = useColorMode()
</script>

<template>
  <div class="topbar">
    <div class="site-container topbar__inner">
      <p class="topbar__place">{{ content.topbar.place }}</p>

      <div class="topbar__links">
        <a href="tel:+6075627290">07-562 7290</a>
        <a href="https://wa.me/60125074241" target="_blank" rel="noopener">
          {{ content.topbar.whatsapp }}
        </a>
        <a href="mailto:operation@merit.edu.my" class="hidden md:inline">
          {{ content.topbar.email }}
        </a>
        <span class="topbar__divider" aria-hidden="true"></span>
        <button
          class="topbar__button"
          type="button"
          :aria-label="locale === 'en' ? 'BM — Tukar ke Bahasa Malaysia' : 'EN — Switch to English'"
          @click="toggleLocale"
        >
          {{ locale === 'en' ? 'BM' : 'EN' }}
        </button>
        <button
          class="topbar__button"
          type="button"
          :aria-label="colorMode.value === 'dark' ? 'Use light theme' : 'Use dark theme'"
          @click="colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'"
        >
          <svg v-if="colorMode.value === 'dark'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
          <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
