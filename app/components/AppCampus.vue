<script setup>
const content = useSiteContent()
</script>

<template>
  <section id="campus" class="section">
    <div class="site-container">
      <div class="section-head">
        <div>
          <p class="eyebrow">{{ content.campus.eyebrow }}</p>
          <h2 class="section-title">{{ content.campus.title }}</h2>
        </div>
        <p class="lede">{{ content.campus.lede }}</p>
      </div>

      <div class="campus-grid">
        <figure v-reveal class="campus-photo campus-photo--large">
          <img
            src="/images/site/students-campus.jpg"
            :alt="content.campus.captions.students"
            width="1200"
            height="538"
            loading="lazy"
          />
          <figcaption>{{ content.campus.captions.students }}</figcaption>
        </figure>
        <figure v-reveal="{ delay: 80 }" class="campus-photo">
          <img
            src="/images/site/classroom.jpg"
            :alt="content.campus.captions.classroom"
            width="510"
            height="450"
            loading="lazy"
          />
          <figcaption>{{ content.campus.captions.classroom }}</figcaption>
        </figure>
        <figure v-reveal="{ delay: 140 }" class="campus-photo">
          <img
            src="/images/site/table-setting.jpg"
            :alt="content.campus.captions.table"
            width="1600"
            height="683"
            loading="lazy"
          />
          <figcaption>{{ content.campus.captions.table }}</figcaption>
        </figure>
      </div>

      <ul class="facility-list">
        <li v-for="facility in content.campus.facilities" :key="facility">{{ facility }}</li>
      </ul>

      <div class="mt-8">
        <NuxtLink to="/about#campus" class="text-link">
          {{ content.campus.cta }}
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
