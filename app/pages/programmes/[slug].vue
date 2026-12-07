<script setup>
import { getProgramme, programmes, programmeStatusKey } from '~/data/programmes'

const route = useRoute()
const content = useSiteContent()
const localize = useLocalized()
const locale = inject('locale', ref('en'))
const { absolute } = useSiteMeta()

const programme = getProgramme(String(route.params.slug))

if (!programme) {
  throw createError({ statusCode: 404, statusMessage: 'Programme not found' })
}

const statusLabel = content.value.programmes.status[programmeStatusKey(programme)]
const levelLabel = locale.value === 'bm' ? `SKM Tahap ${programme.level}` : `SKM Level ${programme.level}`
const fullTimeLabel =
  programme.fullTime === 'active'
    ? locale.value === 'bm' ? 'Aktif' : 'Active'
    : programme.fullTime === 'pending'
      ? locale.value === 'bm' ? 'Menunggu pengesahan JPK' : 'Pending JPK verification'
      : locale.value === 'bm' ? 'Tidak ditawarkan' : 'Not offered'

const interestFor = () => {
  if (programme.sector === 'it') return 'ppa-it'
  if (programme.fullTime === 'active') return 'full-time-fnb'
  return 'ppa-fnb'
}

const heroImage =
  programme.sector === 'it'
    ? '/images/site/heroes/programme-it.webp'
    : '/images/site/heroes/programme-fnb.webp'

const related = programmes
  .filter((item) => item.sector === programme.sector && item.slug !== programme.slug)
  .slice(0, 3)

useSeoMeta({
  title: `${localize(programme.title)} | Merit Skills Academy`,
  description: localize(programme.summary),
  ogTitle: `${localize(programme.title)} | Merit Skills Academy`,
  ogDescription: localize(programme.summary),
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: localize(programme.title),
        description: localize(programme.summary),
        courseCode: programme.code,
        educationalCredentialAwarded: `SKM Level ${programme.level}`,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'Merit Skills Academy Sdn Bhd',
          url: absolute(''),
        },
      }),
    },
  ],
})
</script>

<template>
  <div>
    <AppPageHero
      :eyebrow="`${localize(programme.sectorLabel)} · ${programme.code}`"
      :title="localize(programme.title)"
      :lede="localize(programme.summary)"
      :image="heroImage"
      :image-alt="localize(programme.title)"
      :cta-label="locale === 'bm' ? 'Tanya tentang program ini' : 'Enquire about this programme'"
      :cta-to="`/contact?interest=${interestFor()}#enquiry`"
    />

    <section class="section section--tight">
      <div class="site-container detail-grid">
        <div>
          <div v-reveal>
            <h2 class="section-title"> {{ locale === 'bm' ? 'Untuk siapa' : 'Who it is for' }}</h2>
            <p class="about-body mt-5">{{ localize(programme.forWho) }}</p>
          </div>

          <div v-if="programme.modules?.length" v-reveal="{ delay: 80 }" class="mt-12">
            <h2 class="section-title">{{ locale === 'bm' ? 'Modul utama' : 'Core modules' }}</h2>
            <ul class="module-list">
              <li v-for="module in programme.modules" :key="localize(module)">{{ localize(module) }}</li>
            </ul>
          </div>

          <div v-else v-reveal="{ delay: 80 }" class="mt-12">
            <h2 class="section-title">{{ locale === 'bm' ? 'Modul' : 'Modules' }}</h2>
            <p class="about-body mt-5">
              {{ locale === 'bm'
                ? 'Ringkasan modul penuh tersedia atas permintaan. Hubungi kami untuk silibus dan jadual terkini.'
                : 'The full module outline is available on request. Contact us for the current syllabus and schedule.' }}
            </p>
          </div>

          <div v-if="programme.fullTime === 'pending'" v-reveal="{ delay: 120 }" class="mt-12">
            <hr class="rule" />
            <p class="programme-note mt-4">
              {{ locale === 'bm'
                ? 'Penyampaian sepenuh masa untuk program ini menunggu pengesahan JPK. Pendaftaran belum dibuka.'
                : 'Full-time delivery for this programme is pending JPK verification. Enrolment is not open yet.' }}
            </p>
          </div>
        </div>

        <aside v-reveal="{ delay: 100 }" class="detail-aside">
          <div class="detail-fact">
            <span>{{ content.programmes.columns.code }}</span>
            <span>{{ programme.code }}</span>
          </div>
          <div class="detail-fact">
            <span>{{ content.programmes.columns.level }}</span>
            <span>{{ levelLabel }}</span>
          </div>
          <div class="detail-fact">
            <span>{{ content.programmes.columns.duration }}</span>
            <span>{{ localize(programme.duration) }}</span>
          </div>
          <div class="detail-fact">
            <span>{{ locale === 'bm' ? 'Sektor' : 'Sector' }}</span>
            <span>{{ localize(programme.sectorLabel) }}</span>
          </div>
          <div class="detail-fact">
            <span>{{ locale === 'bm' ? 'Sepenuh masa' : 'Full-time' }}</span>
            <span>{{ fullTimeLabel }}</span>
          </div>
          <div class="detail-fact">
            <span>{{ content.programmes.columns.status }}</span>
            <span>{{ statusLabel }}</span>
          </div>
          <div class="detail-fact">
            <span>PPA-PPT</span>
            <span>{{ programme.ppaActive ? (locale === 'bm' ? 'Aktif' : 'Active') : (locale === 'bm' ? 'Tidak aktif' : 'Not active') }}</span>
          </div>

          <NuxtLink
            :to="{ path: '/contact', query: { interest: interestFor() }, hash: '#enquiry' }"
            class="btn btn--orange w-full mt-6"
          >
            {{ locale === 'bm' ? 'Tanya tentang program ini' : 'Enquire about this programme' }}
          </NuxtLink>
          <a href="https://wa.me/60125074241" target="_blank" rel="noopener" class="btn btn--ghost w-full mt-3">
            {{ content.enquiry.whatsapp }}
          </a>
        </aside>
      </div>
    </section>

    <section v-if="related.length" class="section section--paper-2">
      <div class="site-container">
        <p class="eyebrow">{{ locale === 'bm' ? 'Program berkaitan' : 'Related programmes' }}</p>
        <div class="programme-table">
          <NuxtLink v-for="item in related" :key="item.slug" :to="`/programmes/${item.slug}`" class="programme-row">
            <span class="programme-code">{{ item.code }}</span>
            <span class="programme-main">
              <span class="programme-name">{{ localize(item.title) }}</span>
              <span class="programme-summary">{{ localize(item.summary) }}</span>
            </span>
            <span class="programme-meta">
              <span>{{ locale === 'bm' ? `SKM Tahap ${item.level}` : `SKM Level ${item.level}` }}</span>
              <span>{{ localize(item.duration) }}</span>
            </span>
            <span class="programme-arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

