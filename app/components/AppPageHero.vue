<script setup>
const props = defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lede: { type: String, default: '' },
  image: { type: String, required: true },
  imageAlt: { type: String, default: '' },
  ctaLabel: { type: String, default: '' },
  ctaTo: { type: String, default: '' },
  ctaHref: { type: String, default: '' },
  imagePosition: { type: String, default: 'center' },
})

const asset = useAsset()
</script>

<template>
  <section class="page-hero">
    <img
      class="page-hero__image"
      :src="asset(image)"
      :alt="imageAlt"
      :style="{ objectPosition: imagePosition }"
      fetchpriority="high"
    />
    <div class="page-hero__scrim" aria-hidden="true"></div>

    <div class="site-container page-hero__content">
      <p v-if="eyebrow" class="page-hero__eyebrow">{{ eyebrow }}</p>
      <h1>{{ title }}</h1>
      <p v-if="lede" class="page-hero__lede">{{ lede }}</p>

      <div v-if="ctaLabel" class="page-hero__actions">
        <NuxtLink v-if="ctaTo" :to="ctaTo" class="btn btn--orange">
          {{ ctaLabel }}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M5 12h14m-5-5 5 5-5 5" />
          </svg>
        </NuxtLink>
        <a v-else-if="ctaHref" :href="ctaHref" target="_blank" rel="noopener" class="btn btn--orange">
          {{ ctaLabel }}
        </a>
      </div>

      <slot name="actions" />
    </div>
  </section>
</template>
