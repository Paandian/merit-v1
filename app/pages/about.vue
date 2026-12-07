<script setup>
const content = useSiteContent()
const locale = inject('locale', ref('en'))

const offerings = computed(() =>
  locale.value === 'bm'
    ? [
        { title: 'Latihan F&B', text: 'Servis dan penyeliaan makanan & minuman, daripada asas servis hingga penyeliaan syif dan kawalan inventori.' },
        { title: 'Sistem komputer', text: 'Operasi dan pentadbiran sistem komputer, serta laluan rangkaian yang sedang menunggu pengesahan JPK.' },
        { title: 'PPA-PPT', text: 'Penilaian untuk pekerja berpengalaman dalam F&B dan sistem komputer, dengan laluan persiapan atau terus.' },
      ]
    : [
        { title: 'F&B training', text: 'Food & beverage service and supervision, from basic service to shift supervision and inventory control.' },
        { title: 'Computer systems', text: 'Computer system operation and administration, with network pathways pending JPK verification.' },
        { title: 'PPA-PPT', text: 'Assessment for experienced F&B and computer systems workers, with a guided or direct route.' },
      ],
)

const recognition = computed(() =>
  locale.value === 'bm'
    ? ['JPK Pusat Bertauliah L02145', 'HRD Corp penyedia latihan', 'PTPK', 'CompTIA Partner', 'FeMAC', 'SME Corp PMKS', 'MSC Status']
    : ['JPK Accredited Centre L02145', 'HRD Corp training provider', 'PTPK', 'CompTIA Partner', 'FeMAC', 'SME Corp PMKS', 'MSC Status'],
)

useSeoMeta({
  title: 'About | Merit Skills Academy',
  description:
    'Merit Skills Academy is a JPK-accredited training centre L02145 in Skudai, Johor. F&B, computer systems and PPA-PPT assessment since 2003.',
  ogTitle: 'About | Merit Skills Academy',
  ogDescription:
    'A JPK-accredited training centre in Skudai, Johor. F&B, computer systems and PPA-PPT assessment since 2003.',
})
</script>

<template>
  <div>
    <AppPageHero
      :eyebrow="content.about.eyebrow"
      :title="content.about.title"
      :lede="content.about.body"
      image="/images/site/heroes/about.webp"
      :image-alt="locale === 'bm' ? 'Pelajar di kampus Skudai' : 'Students at the Skudai campus'"
      :cta-label="locale === 'bm' ? 'Lihat pentauliahan' : 'View accreditation'"
      cta-to="/accreditation"
    />

    <section class="section section--tight">
      <div class="site-container">
        <div class="steps">
          <div v-for="(item, index) in offerings" :key="item.title" class="step">
            <span class="step__number">{{ String(index + 1).padStart(2, '0') }}</span>
            <div>
              <h2 class="step__title">{{ item.title }}</h2>
              <p class="step__text">{{ item.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--paper-2">
      <div class="site-container about-grid">
        <div>
          <p class="eyebrow">{{ locale === 'bm' ? 'Pengiktirafan' : 'Recognition' }}</p>
          <h2 class="section-title">{{ locale === 'bm' ? 'Yang kami pegang.' : 'What we hold.' }}</h2>
          <p class="about-body">
            {{ locale === 'bm'
              ? 'Kami ialah Pusat Bertauliah JPK (L02145) dan penyedia latihan berdaftar HRD Corp. Dokumen penuh boleh dilihat di halaman pentauliahan.'
              : 'We are a JPK Accredited Centre (L02145) and a registered HRD Corp training provider. Full documents are available on the accreditation page.' }}
          </p>
          <NuxtLink to="/accreditation" class="btn btn--ghost mt-6">
            {{ locale === 'bm' ? 'Lihat pentauliahan' : 'View accreditation' }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M5 12h14m-5-5 5 5-5 5" />
            </svg>
          </NuxtLink>
        </div>

        <ul class="facility-list">
          <li v-for="item in recognition" :key="item">{{ item }}</li>
        </ul>
      </div>
    </section>

    <AppCampus compact />
    <AppPartners />
  </div>
</template>

