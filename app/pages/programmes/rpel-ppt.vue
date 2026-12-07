<script setup>
const content = useSiteContent()
const locale = inject('locale', ref('en'))

const steps = computed(() =>
  locale.value === 'bm'
    ? [
        { number: '01', title: 'Semak kelayakan', text: 'Beritahu kami pengalaman, peranan dan dokumen anda. Kami semak laluan yang paling sesuai.' },
        { number: '02', title: 'Pilih laluan', text: 'Laluan berpandu 3–5 hari, atau duduk penilaian terus jika anda sudah bersedia.' },
        { number: '03', title: 'Persiapan atau penilaian', text: 'Hadiri persiapan di kampus Skudai, atau terus ke penilaian PPA-PPT JPK.' },
        { number: '04', title: 'Pensijilan', text: 'Selepas lulus, pensijilan JPK dikeluarkan. Program persiapan sendiri menghasilkan sijil dalaman Merit.' },
      ]
    : [
        { number: '01', title: 'Check eligibility', text: 'Tell us your experience, role and documents. We confirm the right route for you.' },
        { number: '02', title: 'Choose a route', text: 'Take the 3–5 day guided preparation, or sit the assessment directly if you are ready.' },
        { number: '03', title: 'Prepare or assess', text: 'Attend preparation at the Skudai campus, or go straight to the JPK PPA-PPT assessment.' },
        { number: '04', title: 'Certification', text: 'Pass the assessment and receive JPK certification. The preparation programme itself leads to an internal Merit certificate.' },
      ],
)

const faqs = computed(() =>
  locale.value === 'bm'
    ? [
        { q: 'Adakah saya perlu hadir kelas?', a: 'Tidak semestinya. Jika anda yakin dengan pengalaman anda, anda boleh menduduki penilaian PPA-PPT terus dengan membayar yuran peperiksaan JPK. Laluan berpandu disediakan jika anda mahukan persiapan.' },
        { q: 'Berapa lama program persiapan?', a: 'Biasanya 3–5 hari, bergantung kepada bidang dan kesediaan anda. Yuran bimbingan dan yuran peperiksaan JPK dibayar berasingan.' },
        { q: 'Adakah sijil dikeluarkan oleh JPK?', a: 'Pensijilan JPK hanya dikeluarkan selepas anda lulus penilaian PPA-PPT. Program persiapan menyediakan sijil dalaman Merit, bukan pensijilan JPK.' },
        { q: 'Bidang apa yang aktif?', a: 'PPA-PPT aktif untuk Operasi Servis Makanan & Minuman (SKM Tahap 2), Penyeliaan Operasi Makanan & Minuman (SKM Tahap 3) dan Operasi Sistem Komputer (SKM Tahap 3).' },
        { q: 'Berapa yurannya?', a: 'Yuran bergantung kepada laluan dan bidang. Hubungi kami untuk kadar semasa dan struktur bayaran.' },
      ]
    : [
        { q: 'Do I have to attend classes?', a: 'Not necessarily. If you are confident in your experience, you can sit the PPA-PPT assessment directly by paying the JPK exam fee. The guided route is there if you want preparation.' },
        { q: 'How long is the preparation programme?', a: 'Usually 3–5 days, depending on the area and your readiness. Guidance fees and the JPK exam fee are paid separately.' },
        { q: 'Is the certificate issued by JPK?', a: 'JPK certification is issued only after you pass the PPA-PPT assessment. The preparation programme leads to an internal Merit certificate, not JPK certification.' },
        { q: 'Which areas are active?', a: 'PPA-PPT is active for F&B Service Operation (SKM Level 2), F&B Operation Supervision (SKM Level 3) and Computer System Operation (SKM Level 3).' },
        { q: 'How much does it cost?', a: 'Fees depend on the route and area. Contact us for current rates and the payment structure.' },
      ],
)

useSeoMeta({
  title: 'PPA-PPT Assessment | Merit Skills Academy',
  description:
    'Turn F&B or computer systems experience into JPK PPA-PPT certification. Guided 3–5 day preparation or direct assessment at Merit Skills Academy L02145, Skudai.',
  ogTitle: 'PPA-PPT Assessment | Merit Skills Academy',
  ogDescription:
    'Guided preparation or direct JPK PPA-PPT assessment for experienced F&B and computer systems workers in Johor.',
})
</script>

<template>
  <div>
    <AppPageHero
      :eyebrow="content.ppa.eyebrow"
      :title="content.ppa.title"
      :lede="content.ppa.lede"
      image="/images/site/heroes/ppa.webp"
      :image-alt="locale === 'bm' ? 'Penilaian PPA-PPT di meja dengan borang semakan' : 'A PPA-PPT assessment at a table with a checklist'"
      :cta-label="content.ppa.cta"
      cta-to="/contact?interest=ppa-fnb#enquiry"
    />

    <section class="section section--deep">
      <div class="site-container">
        <div class="ppa-grid">
          <div v-for="(route, index) in content.ppa.routes" :key="route.label" v-reveal="{ delay: index * 80 }" class="ppa-route">
            <p class="ppa-route__label">{{ route.label }}</p>
            <h2 class="ppa-route__title">{{ route.title }}</h2>
            <p class="ppa-route__text">{{ route.text }}</p>
          </div>
        </div>

        <div class="ppa-active">
          <p class="ppa-active__title">{{ content.ppa.activeTitle }}</p>
          <ul>
            <li v-for="area in content.ppa.active" :key="area">{{ area }}</li>
          </ul>
        </div>

        <p class="ppa-note">{{ content.ppa.note }}</p>

        <div class="ppa-actions">
          <NuxtLink :to="{ path: '/contact', query: { interest: 'ppa-fnb' }, hash: '#enquiry' }" class="btn btn--light">
            {{ content.ppa.cta }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M5 12h14m-5-5 5 5-5 5" />
            </svg>
          </NuxtLink>
          <a href="https://wa.me/60125074241" target="_blank" rel="noopener" class="btn btn--outline-light">
            {{ content.enquiry.whatsapp }}
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="site-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">{{ locale === 'bm' ? 'Proses' : 'Process' }}</p>
            <h2 class="section-title">{{ locale === 'bm' ? 'Dari pengalaman ke pensijilan.' : 'From experience to certification.' }}</h2>
          </div>
          <p class="lede">
            {{ locale === 'bm'
              ? 'Empat langkah. Tiada kelas tambahan jika anda hanya mahu dinilai.'
              : 'Four steps. No extra classes if you only want to be assessed.' }}
          </p>
        </div>

        <div class="steps">
          <div v-for="step in steps" :key="step.number" class="step">
            <span class="step__number">{{ step.number }}</span>
            <div>
              <h3 class="step__title">{{ step.title }}</h3>
              <p class="step__text">{{ step.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--paper-2">
      <div class="site-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">FAQ</p>
            <h2 class="section-title">{{ locale === 'bm' ? 'Soalan lazim.' : 'Common questions.' }}</h2>
          </div>
        </div>

        <div class="faq">
          <details v-for="item in faqs" :key="item.q">
            <summary>{{ item.q }}</summary>
            <p>{{ item.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="site-container">
        <div class="about-grid">
          <div>
            <p class="eyebrow">{{ locale === 'bm' ? 'Pertanyaan' : 'Enquiry' }}</p>
            <h2 class="section-title">{{ locale === 'bm' ? 'Semak kelayakan anda.' : 'Check your eligibility.' }}</h2>
            <p class="about-body">
              {{ locale === 'bm'
                ? 'Beritahu kami bidang dan pengalaman anda. Kami akan maklumkan dokumen, laluan dan yuran semasa.'
                : 'Tell us your area and experience. We will confirm the documents, route and current fees.' }}
            </p>
          </div>
          <div class="flex flex-col gap-3">
            <NuxtLink :to="{ path: '/contact', query: { interest: 'ppa-fnb' }, hash: '#enquiry' }" class="btn btn--orange">
              {{ locale === 'bm' ? 'PPA-PPT — F&B' : 'PPA-PPT — F&B' }}
            </NuxtLink>
            <NuxtLink :to="{ path: '/contact', query: { interest: 'ppa-it' }, hash: '#enquiry' }" class="btn btn--ghost">
              {{ locale === 'bm' ? 'PPA-PPT — Sistem Komputer' : 'PPA-PPT — Computer Systems' }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>


