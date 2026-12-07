<script setup>
const content = useSiteContent()
</script>

<template>
  <section id="ppa" class="section section--deep" data-label="03 / PPA-PPT">
    <div class="site-container">
      <div v-reveal class="section-head">
        <div>
          <p class="eyebrow">{{ content.ppa.eyebrow }}</p>
          <h2 class="section-title">{{ content.ppa.title }}</h2>
        </div>
        <p class="lede">{{ content.ppa.lede }}</p>
      </div>

      <div class="ppa-grid">
        <div v-for="(route, index) in content.ppa.routes" :key="route.label" v-reveal="{ delay: index * 80 }" class="ppa-route">
          <p class="ppa-route__label">{{ route.label }}</p>
          <h3 class="ppa-route__title">{{ route.title }}</h3>
          <p class="ppa-route__text">{{ route.text }}</p>
        </div>
      </div>

      <div class="ppa-active">
        <p class="ppa-active__title">{{ content.ppa.activeTitle }}</p>
        <ul>
          <li v-for="area in content.ppa.active" :key="area">{{ area }}</li>
        </ul>
      </div>

      <p class="ppa-note">{{ content.ppa.note }}</p>

      <div class="ppa-actions">
        <NuxtLink to="/programmes/rpel-ppt" class="btn btn--light">
          {{ content.ppa.cta }}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M5 12h14m-5-5 5 5-5 5" />
          </svg>
        </NuxtLink>
        <a href="https://wa.me/60125074241" target="_blank" rel="noopener" class="btn btn--outline-light">
          {{ content.enquiry.whatsapp }}
        </a>
      </div>
    </div>
  </section>
</template>

