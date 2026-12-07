<script setup>
defineProps({
  error: {
    type: Object,
    default: () => ({}),
  },
})

const handleError = () => clearError({ redirect: '/' })

useHead({
  title: 'Page not found | Merit Skills Academy',
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
})
</script>

<template>
  <div class="error-page">
    <div class="site-container">
      <NuxtLink to="/" class="brand error-brand">
        <img src="/images/brand/merit-mark-300.png" alt="" class="brand__logo" width="300" height="201" />
        <span class="brand__text">
          <strong>Merit Skills Academy</strong>
          <small>Pusat Bertauliah · L02145</small>
        </span>
      </NuxtLink>

      <main class="error-main">
        <p class="eyebrow">{{ error.statusCode || 404 }}</p>
        <h1>
          {{ error.statusCode === 404 ? 'That page is not here.' : 'Something went wrong.' }}
        </h1>
        <p class="lede">
          {{ error.statusCode === 404
            ? 'The link may be old, or the page may have moved. Start with the programmes or contact the centre.'
            : 'Please try again. If it keeps happening, call 07-562 7290 or WhatsApp 012-507 4241.' }}
        </p>
        <div class="flex flex-wrap gap-3 mt-8">
          <button type="button" class="btn btn--primary" @click="handleError">
            Back to home
          </button>
          <NuxtLink to="/programmes" class="btn btn--ghost">Programmes</NuxtLink>
          <NuxtLink to="/contact" class="btn btn--ghost">Contact</NuxtLink>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  padding: 24px 0 80px;
  background: var(--paper);
  color: var(--ink);
}

.error-brand {
  margin-bottom: 80px;
}

.error-main {
  max-width: 680px;
  padding-top: 40px;
  border-top: 1px solid var(--line);
}

.error-main h1 {
  font-size: clamp(2.6rem, 6vw, 4.8rem);
  margin-bottom: 20px;
}
</style>

