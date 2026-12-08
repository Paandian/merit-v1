<script setup>
const content = useSiteContent()
const locale = inject('locale', ref('en'))

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=No.+36A+%26+38A,+Jalan+Pulai+22,+Taman+Pulai+Utama,+81300+Skudai,+Johor'

const mapOpen = ref(false)
const mapClose = ref(null)

const openMap = async () => {
  mapOpen.value = true
  await nextTick()
  mapClose.value?.focus()
}

const closeMap = () => {
  mapOpen.value = false
}

const onMapKeydown = (event) => {
  if (event.key === 'Escape' && mapOpen.value) closeMap()
}

onMounted(() => window.addEventListener('keydown', onMapKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onMapKeydown)
  if (process.client) document.body.style.overflow = ''
})

watch(mapOpen, (open) => {
  if (process.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

useSeoMeta({
  title: 'Contact | Merit Skills Academy',
  description:
    'Visit Merit Skills Academy at No. 36A & 38A, Jalan Pulai 22, Taman Pulai Utama, 81300 Skudai, Johor. Call 07-562 7290 or WhatsApp 012-507 4241.',
  ogTitle: 'Contact | Merit Skills Academy',
  ogDescription:
    'Visit the Skudai campus, call 07-562 7290 or WhatsApp 012-507 4241.',
})
</script>

<template>
  <div>
    <AppPageHero
      :eyebrow="content.footer.contact"
      :title="content.contactPage.title"
      :lede="content.contactPage.lede"
      image="/images/site/heroes/contact.webp"
      :image-alt="locale === 'bm' ? 'Pelajar di kampus Skudai' : 'Students at the Skudai campus'"
      :cta-label="content.enquiry.whatsapp"
      cta-href="https://wa.me/60125074241"
    />

    <section class="section section--tight">
      <div class="site-container detail-grid">
        <div>
          <div class="detail-aside">
            <div class="detail-fact">
              <span>{{ content.contactPage.addressLabel }}</span>
              <span>{{ content.contactPage.address }}</span>
            </div>
            <div class="detail-fact">
              <span>{{ content.contactPage.phoneLabel }}</span>
              <a href="tel:+6075627290">07-562 7290</a>
            </div>
            <div class="detail-fact">
              <span>{{ content.contactPage.whatsappLabel }}</span>
              <a href="https://wa.me/60125074241" target="_blank" rel="noopener">012-507 4241</a>
            </div>
            <div class="detail-fact">
              <span>{{ content.contactPage.emailLabel }}</span>
              <a href="mailto:operation@merit.edu.my">operation@merit.edu.my</a>
            </div>
          </div>

          <p class="about-body">{{ content.contactPage.visitNote }}</p>

          <a
            :href="mapsUrl"
            target="_blank"
            rel="noopener"
            class="btn btn--ghost mt-6"
          >
            {{ content.contactPage.mapCta }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M14 3h7v7m0-7L10 14M5 6v13h13" />
            </svg>
          </a>
        </div>

        <figure class="campus-photo campus-photo--map">
          <button
            type="button"
            class="map-trigger"
            aria-haspopup="dialog"
            :aria-label="locale === 'bm' ? 'Lihat peta penuh — buka peta lokasi kampus' : 'View full map — open the campus location map'"
            @click="openMap"
          >
            <img
              src="/images/site/location-map.jpg"
              :alt="content.contactPage.mapLabel"
              width="1800"
              height="880"
              loading="lazy"
            />
            <span class="map-trigger__hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
              </svg>
              {{ locale === 'bm' ? 'Lihat peta penuh' : 'View full map' }}
            </span>
          </button>
          <figcaption>{{ content.contactPage.mapLabel }}</figcaption>
        </figure>
      </div>
    </section>

    <Teleport to="body">
      <div
        v-if="mapOpen"
        class="map-modal"
        role="dialog"
        aria-modal="true"
        :aria-label="locale === 'bm' ? 'Peta lokasi kampus' : 'Campus location map'"
        @click.self="closeMap"
      >
        <div class="map-modal__panel">
          <div class="map-modal__head">
            <div>
              <p class="eyebrow">{{ content.contactPage.mapLabel }}</p>
              <p class="map-modal__title">{{ content.contactPage.address }}</p>
            </div>
            <button ref="mapClose" type="button" class="btn btn--ghost" @click="closeMap">
              {{ locale === 'bm' ? 'Tutup' : 'Close' }}
            </button>
          </div>

          <div class="map-modal__body">
            <img
              src="/images/site/location-map.jpg"
              :alt="content.contactPage.mapLabel"
              width="1800"
              height="880"
            />
          </div>

          <div class="map-modal__actions">
            <a :href="mapsUrl" target="_blank" rel="noopener" class="btn btn--orange">
              {{ locale === 'bm' ? 'Buka dalam Google Maps' : 'Open in Google Maps' }}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M14 3h7v7m0-7L10 14M5 6v13h13" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </Teleport>

    <AppConsultation />
  </div>
</template>



