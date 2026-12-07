<script setup>
const content = useSiteContent()

defineProps({
  compact: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <section id="campus" class="section" data-label="04 / Campus">
    <div class="site-container">
      <div v-reveal class="section-head">
        <div>
          <p class="eyebrow">{{ content.campus.eyebrow }}</p>
          <h2 class="section-title">{{ content.campus.title }}</h2>
        </div>
        <p class="lede">{{ content.campus.lede }}</p>
      </div>

      <div v-if="!compact" class="campus-grid">
        <figure v-reveal class="campus-photo campus-photo--large">
          <img
            src="/images/site/heroes/about.webp"
            :alt="content.campus.captions.students"
            width="1200"
            height="538"
            loading="lazy"
          />
          <figcaption>{{ content.campus.captions.students }}</figcaption>
        </figure>
        <figure v-reveal="{ delay: 80 }" class="campus-photo">
          <img
            src="/images/site/facilities/lecture-room.webp"
            :alt="content.campus.captions.classroom"
            width="1200"
            height="800"
            loading="lazy"
          />
          <figcaption>{{ content.campus.captions.classroom }}</figcaption>
        </figure>
        <figure v-reveal="{ delay: 140 }" class="campus-photo">
          <img
            src="/images/site/facilities/fb-mockup-lab.webp"
            :alt="content.campus.captions.table"
            width="1200"
            height="800"
            loading="lazy"
          />
          <figcaption>{{ content.campus.captions.table }}</figcaption>
        </figure>
      </div>

      <ul class="facility-list">
        <li v-for="facility in content.campus.facilities" :key="facility">{{ facility }}</li>
      </ul>

      <div class="mt-8">
        <NuxtLink to="/facilities" class="text-link">
          {{ content.campus.cta }}
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>



