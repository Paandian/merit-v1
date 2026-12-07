<script setup>
const content = useSiteContent()
const locale = inject('locale', ref('en'))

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
            href="https://www.google.com/maps/search/?api=1&query=No.+36A+%26+38A,+Jalan+Pulai+22,+Taman+Pulai+Utama,+81300+Skudai,+Johor"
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
          <img
            src="/images/site/location-map.jpg"
            :alt="content.contactPage.mapLabel"
            width="1800"
            height="880"
            loading="lazy"
          />
          <figcaption>{{ content.contactPage.mapLabel }}</figcaption>
        </figure>
      </div>
    </section>

    <AppConsultation />
  </div>
</template>



