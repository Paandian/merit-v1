<script setup>
import { homeHeroImage } from '~/data/home-hero'

const content = useSiteContent()
</script>

<template>
  <section class="hero">
    <div class="site-container">
      <div class="hero__grid">
        <div v-reveal class="hero__copy">
          <p class="eyebrow">{{ content.hero.eyebrow }}</p>
          <h1 class="hero__title">
            {{ content.hero.title }}
            <span>{{ content.hero.accent }}</span>
          </h1>
          <p class="hero__lede">{{ content.hero.lede }}</p>

          <div class="hero__actions">
            <NuxtLink to="/programmes" class="btn btn--primary">
              {{ content.hero.primary }}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M5 12h14m-5-5 5 5-5 5" />
              </svg>
            </NuxtLink>
            <NuxtLink to="/programmes/rpel-ppt" class="btn btn--ghost">
              {{ content.hero.secondary }}
            </NuxtLink>
          </div>
        </div>

        <figure v-reveal="{ delay: 120 }" class="hero__figure">
          <img
            :src="homeHeroImage"
            :alt="content.hero.caption"
            width="1035"
            height="1330"
            fetchpriority="high"
          />
          <figcaption class="hero__caption">{{ content.hero.caption }}</figcaption>
        </figure>
      </div>

      <div class="proof">
        <div v-for="item in content.hero.proof" :key="item.label" class="proof__item">
          <span class="proof__value">{{ item.value }}</span>
          <span class="proof__label">{{ item.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>


