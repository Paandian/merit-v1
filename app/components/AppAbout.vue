<script setup>
const content = useSiteContent()
</script>

<template>
  <section class="section" data-label="06 / About">
    <div class="site-container about-grid">
      <div v-reveal>
        <p class="eyebrow">{{ content.about.eyebrow }}</p>
        <h2 class="section-title">{{ content.about.title }}</h2>
        <p class="about-body">{{ content.about.body }}</p>
        <div class="mt-8">
          <NuxtLink to="/about" class="btn btn--ghost">
            {{ content.about.cta }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M5 12h14m-5-5 5 5-5 5" />
            </svg>
          </NuxtLink>
        </div>
      </div>

      <div v-reveal="{ delay: 100 }" class="fact-grid">
        <div v-for="fact in content.about.facts" :key="fact.label" class="fact">
          <span class="fact__label">{{ fact.label }}</span>
          <span class="fact__value">{{ fact.value }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
