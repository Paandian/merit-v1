<script setup>
const content = useSiteContent()
</script>

<template>
  <section class="section section--paper-2" data-label="05 / Employers">
    <div class="site-container">
      <div v-reveal class="section-head">
        <div>
          <p class="eyebrow">{{ content.partners.eyebrow }}</p>
          <h2 class="section-title">{{ content.partners.title }}</h2>
        </div>
        <p class="lede">{{ content.partners.lede }}</p>
      </div>

      <div v-reveal class="partner-image">
        <img
          src="/images/site/industry-partners.jpg"
          :alt="content.partners.alt"
          width="1800"
          height="862"
          loading="lazy"
        />
      </div>

      <p class="partner-names">{{ content.partners.names.join(' · ') }}</p>
    </div>
  </section>
</template>

