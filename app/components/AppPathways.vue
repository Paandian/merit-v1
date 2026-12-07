<script setup>
const content = useSiteContent()
</script>

<template>
  <section class="section section--tight" data-label="01 / Pathways">
    <div class="site-container">
      <div v-reveal class="section-head">
        <div>
          <p class="eyebrow">{{ content.pathways.eyebrow }}</p>
          <h2 class="section-title">{{ content.pathways.title }}</h2>
        </div>
        <p class="lede">{{ content.pathways.lede }}</p>
      </div>

      <div class="pathways">
        <NuxtLink
          v-for="(item, index) in content.pathways.items"
          :key="item.number"
          v-reveal="{ delay: index * 70 }"
          :to="item.href"
          class="pathway"
        >
          <span class="pathway__number">{{ item.number }}</span>
          <span>
            <span class="pathway__title">{{ item.title }}</span>
            <span class="pathway__text">{{ item.text }}</span>
            <span class="text-link pathway__cta">{{ item.cta }}</span>
          </span>
          <span class="pathway__arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

