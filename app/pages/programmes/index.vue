<script setup>
import { programmes, programmeStatusKey } from '~/data/programmes'

const route = useRoute()
const content = useSiteContent()
const localize = useLocalized()
const locale = inject('locale', ref('en'))

const activeFilter = ref('all')

const filters = computed(() => [
  { value: 'all', label: locale.value === 'bm' ? 'Semua' : 'All' },
  { value: 'fnb', label: 'F&B' },
  { value: 'it', label: locale.value === 'bm' ? 'Sistem Komputer' : 'Computer Systems' },
  { value: 'ppa', label: 'PPA-PPT' },
  { value: 'full-time', label: locale.value === 'bm' ? 'Sepenuh masa' : 'Full-time' },
])

const filteredProgrammes = computed(() => {
  if (activeFilter.value === 'all') return programmes
  if (activeFilter.value === 'ppa') return programmes.filter((programme) => programme.ppaActive)
  if (activeFilter.value === 'full-time') return programmes.filter((programme) => programme.fullTime !== 'none')
  return programmes.filter((programme) => programme.sector === activeFilter.value)
})

const statusLabel = (programme) => content.value.programmes.status[programmeStatusKey(programme)]
const levelLabel = (programme) =>
  locale.value === 'bm' ? `SKM Tahap ${programme.level}` : `SKM Level ${programme.level}`

onMounted(() => {
  const pathway = route.query.pathway
  if (pathway === 'ppa') activeFilter.value = 'ppa'
  if (pathway === 'full-time') activeFilter.value = 'full-time'
})

useSeoMeta({
  title: 'Programmes | Merit Skills Academy',
  description:
    'JPK programmes at Merit Skills Academy L02145: F&B Service Operation, F&B Operation Supervision, Computer System Operation and more.',
  ogTitle: 'Programmes | Merit Skills Academy',
  ogDescription:
    'F&B and computer systems programmes tied to JPK NOSS codes. Pending programmes are not open for enrolment until verification.',
})
</script>

<template>
  <div>
    <AppPageHero
      :eyebrow="content.programmes.eyebrow"
      :title="content.programmes.title"
      :lede="content.programmes.lede"
      image="/images/site/heroes/programmes.webp"
      :image-alt="locale === 'bm' ? 'Makmal mockup F&B dengan meja fine-dining' : 'F&B mockup lab with fine-dining tables'"
      :cta-label="locale === 'bm' ? 'Semak kelayakan PPA-PPT' : 'Check PPA-PPT eligibility'"
      cta-to="/programmes/rpel-ppt"
    />

    <section class="section section--tight">
      <div class="site-container">
        <div class="filter-bar" role="group" aria-label="Filter programmes">
          <button
            v-for="filter in filters"
            :key="filter.value"
            type="button"
            class="filter-button"
            :class="{ 'is-active': activeFilter === filter.value }"
            @click="activeFilter = filter.value"
          >
            {{ filter.label }}
          </button>
        </div>

        <div class="programme-table">
          <NuxtLink
            v-for="(programme, index) in filteredProgrammes"
            :key="programme.slug"
            v-reveal="{ delay: index * 40 }"
            :to="`/programmes/${programme.slug}`"
            class="programme-row"
          >
            <span class="programme-code">{{ programme.code }}</span>
            <span class="programme-main">
              <span class="programme-name">{{ localize(programme.title) }}</span>
              <span class="programme-summary">{{ localize(programme.summary) }}</span>
            </span>
            <span class="programme-meta">
              <span>{{ levelLabel(programme) }}</span>
              <span>{{ localize(programme.duration) }}</span>
              <span
                class="status"
                :class="{
                  'status--active': programmeStatusKey(programme) === 'active',
                  'status--ppa': programmeStatusKey(programme) === 'ppa',
                  'status--pending': programmeStatusKey(programme) === 'pending',
                }"
              >
                {{ statusLabel(programme) }}
              </span>
            </span>
            <span class="programme-arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </div>

        <p v-if="!filteredProgrammes.length" class="programme-note">
          {{ locale === 'bm' ? 'Tiada program dalam kategori ini buat masa ini.' : 'No programmes in this category yet.' }}
        </p>

        <p class="programme-note">{{ content.programmes.note }}</p>
      </div>
    </section>
  </div>
</template>


