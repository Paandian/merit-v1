<script setup>
import { milestones } from '~/data/events'

const locale = inject('locale', ref('en'))
const localize = useLocalized()

const copy = computed(() =>
  locale.value === 'bm'
    ? {
        eyebrow: 'Acara & berita',
        title: 'Apa yang sedang berlaku.',
        lede: 'Tarikh penilaian, lawatan kampus dan berita pusat. Kami tidak menyiarkan tarikh yang belum disahkan.',
        assessmentTitle: 'Tarikh penilaian PPA-PPT',
        assessmentText:
          'Penilaian PPA-PPT dijadualkan mengikut bidang dan permintaan. Hubungi kami untuk tarikh penilaian seterusnya, dokumen dan yuran semasa.',
        assessmentCta: 'Tanya tarikh penilaian',
        visitTitle: 'Lawatan kampus',
        visitText:
          'Lawatan ke makmal mockup F&B, bilik kuliah dan makmal komputer boleh diatur. Beritahu kami berapa orang yang akan datang.',
        visitCta: 'Tempah lawatan',
        milestonesTitle: 'Perjalanan setakat ini',
        newsTitle: 'Berita',
        newsText:
          'Tiada berita awam yang disiarkan lagi. Ikuti Facebook atau WhatsApp untuk pengumuman penilaian dan acara.',
        newsCta: 'Ikuti Facebook',
        note: 'Tarikh yang belum disahkan tidak akan disiarkan. Jika anda melihat tarikh lama di tempat lain, hubungi pusat untuk pengesahan.',
      }
    : {
        eyebrow: 'Events & news',
        title: 'What is happening.',
        lede: 'Assessment dates, campus visits and centre news. We do not publish dates that are not confirmed.',
        assessmentTitle: 'PPA-PPT assessment dates',
        assessmentText:
          'PPA-PPT assessments are scheduled by area and demand. Contact us for the next assessment date, documents and current fees.',
        assessmentCta: 'Ask for an assessment date',
        visitTitle: 'Campus visits',
        visitText:
          'Visits to the F&B mockup lab, lecture room and computer lab can be arranged. Tell us how many people are coming.',
        visitCta: 'Book a visit',
        milestonesTitle: 'The journey so far',
        newsTitle: 'News',
        newsText:
          'No public news is published yet. Follow Facebook or WhatsApp for assessment dates and events.',
        newsCta: 'Follow Facebook',
        note: 'Unconfirmed dates are not published. If you see an old date elsewhere, contact the centre to verify it.',
      },
)

useSeoMeta({
  title: 'Events & news | Merit Skills Academy',
  description:
    'PPA-PPT assessment dates, campus visits and news from Merit Skills Academy, JPK Centre L02145, Skudai, Johor.',
  ogTitle: 'Events & news | Merit Skills Academy',
  ogDescription:
    'Assessment dates, campus visits and verified milestones from Merit Skills Academy in Skudai.',
})
</script>

<template>
  <div>
    <AppPageHero
      :eyebrow="copy.eyebrow"
      :title="copy.title"
      :lede="copy.lede"
      image="/images/site/heroes/events.webp"
      :image-alt="locale === 'bm' ? 'Bilik kuliah dengan meja dan skrin projektor' : 'A lecture room with desks and a projector screen'"
      :cta-label="copy.assessmentCta"
      cta-href="https://wa.me/60125074241"
    />

    <section class="section section--tight">
      <div class="site-container">
        <div class="about-grid">
          <div>
            <p class="eyebrow">01 / PPA-PPT</p>
            <h2 class="section-title">{{ copy.assessmentTitle }}</h2>
            <p class="about-body">{{ copy.assessmentText }}</p>
            <a href="https://wa.me/60125074241" target="_blank" rel="noopener" class="btn btn--orange mt-6">
              {{ copy.assessmentCta }}
            </a>
          </div>
          <div>
            <p class="eyebrow">02 / Campus</p>
            <h2 class="section-title">{{ copy.visitTitle }}</h2>
            <p class="about-body">{{ copy.visitText }}</p>
            <NuxtLink to="/facilities" class="btn btn--ghost mt-6">
              {{ copy.visitCta }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--paper-2">
      <div class="site-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">{{ locale === 'bm' ? 'Perjalanan' : 'Milestones' }}</p>
            <h2 class="section-title">{{ copy.milestonesTitle }}</h2>
          </div>
          <p class="lede">{{ copy.note }}</p>
        </div>

        <div class="steps">
          <div v-for="(item, index) in milestones" :key="item.year" class="step">
            <span class="step__number">{{ item.year }}</span>
            <div>
              <h3 class="step__title">{{ localize(item.title) }}</h3>
              <p class="step__text">{{ localize(item.text) }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="site-container about-grid">
        <div>
          <p class="eyebrow">{{ locale === 'bm' ? 'Berita' : 'News' }}</p>
          <h2 class="section-title">{{ copy.newsTitle }}</h2>
          <p class="about-body">{{ copy.newsText }}</p>
        </div>
        <div class="flex flex-col gap-3">
          <a href="https://www.facebook.com/meritskills" target="_blank" rel="noopener" class="btn btn--primary">
            {{ copy.newsCta }}
          </a>
          <a href="https://wa.me/60125074241" target="_blank" rel="noopener" class="btn btn--ghost">
            {{ locale === 'bm' ? 'WhatsApp pusat' : 'WhatsApp the centre' }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>


