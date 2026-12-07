<script setup>
const content = useSiteContent()
const locale = inject('locale', ref('en'))

useSeoMeta({
  title: 'Employers | Merit Skills Academy',
  description:
    'HRD Corp claimable F&B and computer systems training, in-house delivery and JPK PPA-PPT assessment for employers in Johor.',
  ogTitle: 'Employers | Merit Skills Academy',
  ogDescription:
    'Train your team on site or at the Skudai campus. HRD Corp claimable training and PPA-PPT assessment.',
})
</script>

<template>
  <div>
    <AppPageHero
      :eyebrow="content.employers.eyebrow"
      :title="content.employers.title"
      :lede="content.employers.lede"
      image="/images/site/heroes/employers.webp"
      :image-alt="locale === 'bm' ? 'Ruang perbincangan dengan meja dan kerusi' : 'A discussion area with tables and chairs'"
      :cta-label="content.employers.cta"
      cta-to="/contact?interest=employer#enquiry"
    />

    <section class="section section--tight">
      <div class="site-container about-grid">
        <div>
          <div class="steps">
            <div v-for="(point, index) in content.employers.points" :key="point" class="step">
              <span class="step__number">{{ String(index + 1).padStart(2, '0') }}</span>
              <div>
                <h2 class="step__title">{{ point }}</h2>
              </div>
            </div>
          </div>

          <p class="programme-note">{{ content.employers.note }}</p>
        </div>

        <div>
          <div class="fact-grid">
            <div class="fact">
              <span class="fact__label">{{ locale === 'bm' ? 'Pusat' : 'Centre' }}</span>
              <span class="fact__value">JPK L02145</span>
            </div>
            <div class="fact">
              <span class="fact__label">{{ locale === 'bm' ? 'Pembiayaan' : 'Funding' }}</span>
              <span class="fact__value">HRD Corp</span>
            </div>
            <div class="fact">
              <span class="fact__label">{{ locale === 'bm' ? 'Lokasi' : 'Location' }}</span>
              <span class="fact__value">Skudai, Johor</span>
            </div>
            <div class="fact">
              <span class="fact__label">{{ locale === 'bm' ? 'Penilaian' : 'Assessment' }}</span>
              <span class="fact__value">PPA-PPT</span>
            </div>
          </div>

          <NuxtLink
            :to="{ path: '/contact', query: { interest: 'employer' }, hash: '#enquiry' }"
            class="btn btn--orange w-full mt-6"
          >
            {{ content.employers.cta }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M5 12h14m-5-5 5 5-5 5" />
            </svg>
          </NuxtLink>
          <a href="https://wa.me/60125074241" target="_blank" rel="noopener" class="btn btn--ghost w-full mt-3">
            {{ content.enquiry.whatsapp }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>


