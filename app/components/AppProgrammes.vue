<script setup>
import { featuredProgrammes, programmeStatusKey } from '~/data/programmes'

const content = useSiteContent()
const localize = useLocalized()
const locale = inject('locale', ref('en'))

const statusLabel = (programme) => {
  const key = programmeStatusKey(programme)
  return content.value.programmes.status[key]
}

const levelLabel = (programme) =>
  locale.value === 'bm' ? `SKM Tahap ${programme.level}` : `SKM Level ${programme.level}`
</script>

<template>
  <section class="section section--paper-2" data-label="02 / Programmes">
    <div class="site-container">
      <div v-reveal class="section-head">
        <div>
          <p class="eyebrow">{{ content.programmes.eyebrow }}</p>
          <h2 class="section-title">{{ content.programmes.title }}</h2>
        </div>
        <p class="lede">{{ content.programmes.lede }}</p>
      </div>

      <div class="programme-table">
        <NuxtLink
          v-for="(programme, index) in featuredProgrammes"
          :key="programme.slug"
          v-reveal="{ delay: index * 60 }"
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

      <p class="programme-note">{{ content.programmes.note }}</p>

      <div class="mt-8">
        <NuxtLink to="/programmes" class="btn btn--ghost">
          {{ content.programmes.cta }}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M5 12h14m-5-5 5 5-5 5" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

