<script setup>
import { facilities } from '~/data/facilities'

const locale = inject('locale', ref('en'))
const localize = useLocalized()
const asset = useAsset()

const copy = computed(() =>
  locale.value === 'bm'
    ? {
        eyebrow: 'Kemudahan',
        title: 'Kampus yang dibina untuk servis.',
        lede: 'Satu makmal mockup fine-dining, bilik kuliah 25 tempat duduk, makmal komputer 20 PC dan ruang sokongan yang digunakan pelajar setiap hari.',
        heroCaption: 'Pelajar di kampus Skudai',
        floorPlanTitle: 'Lihat seluruh ruang.',
        floorPlanText:
          'Pelan lantai sebenar akan diterbitkan apabila lukisan kampus dimuktamadkan. Pelan menunjukkan makmal F&B, bilik kuliah, makmal komputer, bilik sumber, surau, ruang perbincangan dan ruang sokongan.',
        supportTitle: 'Ruang sokongan',
        supportText:
          'Tandas berasingan untuk kakitangan dan pelajar, pejabat pentadbiran, bilik pengurus dan bilik simpanan menyokong operasi harian. Ruang ini tidak dijadikan ruang pemasaran.',
        visit: 'Tempah lawatan kampus',
        placeholder: 'Imej kemudahan ialah placeholder berjenama sehingga foto kampus sebenar diterima.',
        floorPlanLabel: 'Pelan lantai kampus',
      }
    : {
        eyebrow: 'Facilities',
        title: 'A campus built for service.',
        lede: 'One fine-dining mockup lab, a 25-seat lecture room, a 20-PC computer lab and the support spaces students use every day.',
        heroCaption: 'Students at the Skudai campus',
        floorPlanTitle: 'See the whole floor.',
        floorPlanText:
          'The actual floor plan will be published when the campus drawing is finalised. It shows the F&B lab, lecture room, computer lab, resource room, surau, discussion area and support spaces.',
        supportTitle: 'Support spaces',
        supportText:
          'Separate staff and student washrooms, administration office, manager room and store room support daily operations. These are not featured as marketing spaces.',
        visit: 'Book a campus visit',
        placeholder: 'Facility images are branded placeholders until the generated or actual campus photos are supplied.',
        floorPlanLabel: 'Campus floor plan',
      },
)

useSeoMeta({
  title: 'Facilities | Merit Skills Academy',
  description:
    'F&B mockup lab, 25-seat lecture room, 20-PC computer training lab, resource room, surau and discussion area at Merit Skills Academy, Skudai.',
  ogTitle: 'Facilities | Merit Skills Academy',
  ogDescription:
    'A fine-dining mockup lab, lecture room, computer training lab and support spaces in Skudai, Johor.',
})
</script>

<template>
  <div>
    <div class="site-container page-head">
      <p class="eyebrow">{{ copy.eyebrow }}</p>
      <h1>{{ copy.title }}</h1>
      <p>{{ copy.lede }}</p>
    </div>

    <section class="section section--tight">
      <div class="site-container">
        <figure v-reveal class="campus-photo campus-photo--large mb-12">
          <img
            src="/images/site/students-campus.jpg"
            :alt="copy.heroCaption"
            width="1200"
            height="538"
            loading="eager"
          />
          <figcaption>{{ copy.heroCaption }}</figcaption>
        </figure>

        <div class="facility-grid">
          <article
            v-for="(facility, index) in facilities"
            :key="facility.slug"
            v-reveal="{ delay: index * 50 }"
            class="facility-card"
          >
            <div class="facility-card__image">
              <img
                :src="asset(facility.image)"
                :alt="localize(facility.imageAlt)"
                width="1200"
                height="800"
                loading="lazy"
              />
            </div>
            <div class="facility-card__meta">
              <span>{{ facility.number }} / {{ localize(facility.category) }}</span>
              <span>{{ facility.slug === 'fb-mockup-lab' ? (locale === 'bm' ? 'Servis' : 'Service') : (locale === 'bm' ? 'Kampus' : 'Campus') }}</span>
            </div>
            <h2 class="facility-card__title">{{ localize(facility.title) }}</h2>
            <p class="facility-card__summary">{{ localize(facility.summary) }}</p>
            <ul class="facility-card__specs">
              <li v-for="spec in facility.specs" :key="localize(spec)">{{ localize(spec) }}</li>
            </ul>
          </article>
        </div>

        <p class="programme-note mt-8">{{ copy.placeholder }}</p>
      </div>
    </section>

    <section class="section section--paper-2">
      <div class="site-container floor-plan">
        <div>
          <p class="eyebrow">{{ copy.floorPlanLabel }}</p>
          <h2 class="section-title">{{ copy.floorPlanTitle }}</h2>
          <p class="lede mt-6">{{ copy.floorPlanText }}</p>

          <h3 class="mt-10 font-heading text-2xl">{{ copy.supportTitle }}</h3>
          <p class="about-body mt-3">{{ copy.supportText }}</p>

          <a href="https://wa.me/60125074241" target="_blank" rel="noopener" class="btn btn--orange mt-8">
            {{ copy.visit }}
          </a>
        </div>

        <figure class="floor-plan__image">
          <img
            src="/images/site/facilities/floor-plan.jpg"
            :alt="copy.floorPlanLabel"
            width="1600"
            height="1000"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  </div>
</template>
