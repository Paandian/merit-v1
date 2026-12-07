<script setup>
import { homeHeroSlides as slides } from '~/data/home-hero'

const content = useSiteContent()

const SLIDE_MS = 6000
const FADE_MS = 2000

const active = ref(0)
let timer

const stopFade = () => {
  if (timer) {
    clearInterval(timer)
    timer = undefined
  }
}

const startFade = () => {
  if (!process.client) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  stopFade()
  timer = setInterval(() => {
    active.value = (active.value + 1) % slides.length
  }, SLIDE_MS)
}

onMounted(startFade)
onUnmounted(stopFade)

const heroCaption = computed(() => slides[active.value].label)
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

        <figure
          v-reveal="{ delay: 120 }"
          class="hero__figure hero__figure--fade"
          :style="{ '--hero-fade': `${FADE_MS}ms` }"
        >
          <div class="hero__fade">
            <img
              v-for="(slide, index) in slides"
              :key="slide.src"
              :src="slide.src"
              :alt="index === active ? slide.label : ''"
              :aria-hidden="index !== active"
              :class="{ 'is-active': index === active }"
              width="1600"
              height="896"
              :fetchpriority="index === 0 ? 'high' : 'auto'"
            />
          </div>

          <div class="hero__legend" aria-hidden="true">
            <span
              v-for="(slide, index) in slides"
              :key="slide.short"
              :class="{ 'is-active': index === active }"
            >
              {{ slide.short }}
            </span>
          </div>

          <figcaption class="hero__caption">{{ heroCaption }}</figcaption>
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


