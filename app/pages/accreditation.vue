<script setup>
const t = inject('t')
const locale = inject('locale')

const samples = [
  {
    key: 'full-time',
    src: '/images/accreditation/sample-skm-certificate.png',
    titleEn: 'Full-time programme',
    titleBm: 'Program sepenuh masa',
    noteEn: 'SKM sample for a full-time programme',
    noteBm: 'Sampel SKM program sepenuh masa',
  },
  {
    key: 'ppt',
    src: '/images/accreditation/sample-skm-ppt-certificate.png',
    titleEn: 'PPT — prior experience',
    titleBm: 'PPT — pengalaman terdahulu',
    noteEn: 'SKM sample for the PPT assessment route',
    noteBm: 'Sampel SKM laluan penilaian PPT',
  },
]

const activeSample = ref(null)
const sampleOpen = ref(false)
const sampleClose = ref(null)

const openSample = async (sample) => {
  activeSample.value = sample
  sampleOpen.value = true
  await nextTick()
  sampleClose.value?.focus()
}

const closeSample = () => {
  sampleOpen.value = false
  activeSample.value = null
}

const onKeydown = (event) => {
  if (event.key === 'Escape' && sampleOpen.value) closeSample()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (process.client) document.body.style.overflow = ''
})

watch(sampleOpen, (open) => {
  if (process.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

useSeoMeta({
  title: 'Accreditation | Merit Skills Academy',
  description:
    'JPK, HRD Corp, PTPK and partner accreditation for Merit Skills Academy, JPK Centre L02145, Skudai, Johor. Certificates are verified with JPK or at our office.',
})

const publicAccreditations = computed(() => accreditations.filter((cert) => !cert.noDisplay))
const accreditations = [
  {
    title: 'JPK — SLaPB (Sijil Pentauliahan)',
    subtitle: 'Department of Skills Development (JPK)',
    code: 'Center Code: L02145',
    desc: 'Pentauliahan SLaPB authorising the centre to deliver and assess vocational training (T2/T3 qualifications).',
    issuer: 'Jabatan Pembangunan Kemahiran (JPK)',
    certNumber: 'Center Code: L02145',
    issued: '',
    validity: '',
    enSummary: 'JPK SLaPB authorisation for delivery and assessment of vocational programmes (T2/T3).',
    bmSummary: 'Pentauliahan JPK SLaPB untuk penyampaian dan penilaian program vokasional (T2/T3).',
  },
  {
    title: 'JPK — PPA / PPT (IT & FNB)',
    subtitle: 'Department of Skills Development (JPK)',
    code: 'PPA-PPT Centre',
    desc: 'Approval letters for PPA-PPT programmes — includes authorisation for IT Level 3 and F&B Levels 2 & 3 delivery.',
    issuer: 'Jabatan Pembangunan Kemahiran (JPK)',
    certNumber: '',
    issued: '',
    validity: '',
    enSummary: 'Letters of approval for PPA-PPT programmes; includes IT Level 3 and F&B program approvals.',
    bmSummary: 'Surat kelulusan PPA-PPT termasuk pengesahan program IT Tahap 3 dan F&B Tahap 2 & 3.',
  },
  {
    title: 'HRD Corp (TP Certificate)',
    subtitle: 'Human Resource Development Corporation (HRD Corp)',
    code: '',
    desc: 'Training provider certificate (HRDF) — enables employers to claim HRDF incentives for eligible courses.',
    issuer: 'HRD Corp (HRDF)',
    certNumber: '',
    issued: '',
    validity: '',
    enSummary: 'Registered training provider certificate allowing employers to leverage HRDF claims for eligible training.',
    bmSummary: 'Sijil penyedia latihan berdaftar yang membolehkan majikan menuntut elaun HRDF untuk latihan yang layak.',
  },
  {
    title: 'PTPK Certificate',
    subtitle: 'PTPK',
    code: '',
    desc: 'PTPK registration / certificate (program support and recognition).',
    issuer: 'PTPK',
    certNumber: '',
    issued: '',
    validity: '',
    enSummary: 'PTPK registration confirming program support and institutional recognition.',
    bmSummary: 'Pendaftaran PTPK yang mengesahkan sokongan program dan pengiktirafan institusi.',
  },
  {
    title: 'CompTIA Partner Certificate',
    subtitle: 'CompTIA',
    code: '',
    desc: 'CompTIA partner certificate recognising partnership with CompTIA for IT industry certifications.',
    issuer: 'CompTIA',
    certNumber: '',
    issued: '',
    validity: '',
    enSummary: 'Official CompTIA partner certificate acknowledging the centre as a recognised partner for CompTIA certifications.',
    bmSummary: 'Sijil rakan kongsi CompTIA yang mengiktiraf pusat sebagai rakan untuk pensijilan CompTIA.',
  },
  {
    title: 'FeMAC',
    subtitle: 'FeMAC',
    code: '',
    desc: 'FeMAC recognition certificate (industry association recognition).',
    issuer: 'FeMAC',
    certNumber: '',
    issued: '',
    validity: '',
    enSummary: 'Recognition certificate from FeMAC (industry association endorsement).',
    bmSummary: 'Sijil pengiktirafan daripada FeMAC (pengesahan persatuan industri).',
  },
  {
    title: 'SME Corp — PMKS',
    subtitle: 'SME Corporation',
    code: '',
    desc: 'PMKS certification from SME Corp confirming eligibility for SME-related programmes.',
    issuer: 'SME Corp',
    certNumber: '',
    issued: '',
    validity: '',
    enSummary: 'PMKS certificate ensuring eligibility for SME support programmes and related benefits.',
    bmSummary: 'Sijil PMKS yang memastikan kelayakan untuk program sokongan PKS dan manfaat berkaitan.',
  },
  {
    title: 'MSC Status Certificate',
    subtitle: 'Malaysia Digital Economy Corporation (MSC)',
    code: '',
    desc: 'MSC status certificate (digital economy / MSC recognition).',
    // this one already has an image file in resources (~images)
  },
  {
    title: 'Company Registration (SSM) — No Display',
    subtitle: 'Companies Commission of Malaysia (SSM)',
    code: '613352-T',
    desc: 'Company registration document. Marked as No Display per privacy/operational policy.',
    noDisplay: true,
    restrictionLabel: 'P&C',
  },
  {
    title: 'Local Licences (MBIP)',
    subtitle: 'Local Council / Licences',
    code: '',
    desc: 'Local council / licence documents (not for public display).',
    noDisplay: true,
    restrictionLabel: 'No preview',
  },
  {
    title: 'Ministry of Finance Document (MOF) — No Display',
    subtitle: 'Ministry of Finance',
    code: '',
    desc: 'Finance ministry document; marked No Display per policy.',
    noDisplay: true,
    restrictionLabel: 'No preview',
  }
]
</script>
<template>
  <div>
    <AppPageHero
      :eyebrow="t('accreditation')"
      :title="locale.value === 'bm' ? 'Diiktiraf. Boleh disahkan.' : 'Recognised. Verifiable.'"
      :lede="locale.value === 'bm'
        ? 'Merit Skills Academy ialah Pusat Bertauliah JPK L02145. Senarai di bawah menunjukkan skop pentauliahan dan pengiktirafan rakan kongsi kami. Sijil disahkan dengan JPK atau di pejabat kami.'
        : 'Merit Skills Academy is JPK Accredited Centre L02145. The list below sets out our accreditation scope and partner recognitions. Certificates are verified with JPK or at our office.'"
      image="/images/site/heroes/accreditation.webp"
      :image-alt="locale.value === 'bm' ? 'Bilik sumber dengan rak buku dan meja belajar' : 'A resource room with bookshelves and study tables'"
      :cta-label="locale.value === 'bm' ? 'Sahkan dengan kami' : 'Verify with us'"
      cta-href="mailto:operation@merit.edu.my?subject=Accreditation%20verification%20request"
    />

    <section class="section section--paper-2">
      <div class="site-container">
        <div class="sample-skm__intro">
          <p class="eyebrow">{{ locale.value === 'bm' ? 'Sijil pelajar' : 'Student certification' }}</p>
          <h2 class="section-title">
            {{ locale.value === 'bm' ? 'SKM dikeluarkan oleh JPK.' : 'The SKM is issued by JPK.' }}
          </h2>
          <p class="lede">
            {{ locale.value === 'bm'
              ? 'Pelajar yang lulus penilaian JPK menerima Sijil Kemahiran Malaysia (SKM). Sijil ini dikeluarkan oleh Jabatan Pembangunan Kemahiran (JPK), Kerajaan Malaysia. Merit menyampaikan latihan dan penilaian; Merit tidak mengeluarkan SKM.'
              : 'Students who pass the JPK assessment receive a Sijil Kemahiran Malaysia (SKM). It is issued by the Department of Skills Development (JPK), Government of Malaysia. Merit delivers the training and assessment; Merit does not issue the SKM.' }}
          </p>
          <ul class="sample-skm__points">
            <li>{{ locale.value === 'bm' ? 'Dikeluarkan oleh JPK, bukan Merit' : 'Issued by JPK, not by Merit' }}</li>
            <li>{{ locale.value === 'bm' ? 'Sampel dengan data dummy — tiada rekod pelajar sebenar' : 'Sample with dummy data — no real student record' }}</li>
            <li>{{ locale.value === 'bm' ? 'Pentauliahan pusat disahkan dengan JPK atau di pejabat kami' : 'Centre accreditation is verified with JPK or at our office' }}</li>
          </ul>
        </div>

        <div class="sample-skm__samples">
          <figure v-for="sample in samples" :key="sample.key" class="sample-skm__frame">
            <button
              type="button"
              class="sample-skm__button"
              :aria-label="locale.value === 'bm'
                ? `Sampel — data dummy — lihat ${sample.titleBm}`
                : `Sample — dummy data — view ${sample.titleEn}`"
              @click="openSample(sample)"
            >
              <img
                :src="sample.src"
                :alt="locale.value === 'bm'
                  ? `Sampel sijil SKM ${sample.titleBm} dengan data dummy`
                  : `Sample SKM certificate for ${sample.titleEn} with dummy data`"
                width="1176"
                height="888"
                loading="lazy"
                draggable="false"
                @contextmenu.prevent
              />
              <span class="sample-skm__badge">{{ locale.value === 'bm' ? 'Sampel — data dummy' : 'Sample — dummy data' }}</span>
            </button>
            <figcaption>
              <strong>{{ locale.value === 'bm' ? sample.titleBm : sample.titleEn }}</strong>
              <span>{{ locale.value === 'bm' ? sample.noteBm : sample.noteEn }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="site-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">{{ locale.value === 'bm' ? 'Dokumen' : 'Documents' }}</p>
            <h2 class="section-title">{{ locale.value === 'bm' ? 'Yang kami pegang.' : 'What we hold.' }}</h2>
          </div>
          <p class="lede">
            {{ locale.value === 'bm'
              ? 'Ini senarai sahaja. Imej sijil tidak diterbitkan atau boleh dimuat turun. Sahkan pentauliahan kami dengan JPK, atau lihat dokumen asal di pejabat kami.'
              : 'This is a listing only. Certificate images are not published or downloadable. Verify our accreditation with JPK, or view the originals at our office.' }}
          </p>
        </div>

        <div class="credential-grid">
          <article v-for="cert in publicAccreditations" :key="cert.title" class="credential credential--listing">
            <div>
              <p class="credential__issuer">{{ cert.subtitle }}</p>
              <h3 class="credential__title">{{ cert.title }}</h3>
              <p v-if="cert.code" class="credential__code">{{ cert.code }}</p>
              <p class="credential__summary">
                {{ locale.value === 'bm' ? cert.bmSummary || cert.desc : cert.enSummary || cert.desc }}
              </p>
              <p class="credential__note">
                {{ locale.value === 'bm' ? 'Dokumen asal tersedia untuk pengesahan di pejabat.' : 'Original available for verification at the office.' }}
              </p>
            </div>
          </article>
        </div>

        <p class="programme-note">
          {{ locale.value === 'bm'
            ? 'Kami tidak menerbitkan imej sijil. Untuk pengesahan, hubungi JPK dengan kod pusat L02145, atau datang ke pejabat kami untuk melihat dokumen asal.'
            : 'We do not publish certificate images. To verify, contact JPK with centre code L02145, or visit our office to view the original documents.' }}
        </p>
        <p class="programme-note">
          {{ locale.value === 'bm'
            ? 'Dokumen pendaftaran syarikat (SSM), lesen pihak berkuasa tempatan (MBIP) dan Kementerian Kewangan tersedia atas permintaan untuk pengesahan. Dokumen tersebut tidak diterbitkan di sini.'
            : 'Company registration (SSM), local council licences (MBIP) and Ministry of Finance documents are available on request for verification. They are not published here.' }}
        </p>
      </div>
    </section>

    <div
      v-if="sampleOpen && activeSample"
      class="credential-modal sample-modal"
      role="dialog"
      aria-modal="true"
      :aria-label="locale.value === 'bm' ? 'Sampel sijil SKM' : 'Sample SKM certificate'"
      @click.self="closeSample"
    >
      <div class="credential-modal__panel">
        <div class="credential-modal__head">
          <span>
            {{ locale.value === 'bm'
              ? `Sampel sijil SKM — ${activeSample.titleBm} — data dummy`
              : `Sample SKM certificate — ${activeSample.titleEn} — dummy data` }}
          </span>
          <button ref="sampleClose" type="button" class="btn btn--ghost" @click="closeSample">
            {{ locale.value === 'bm' ? 'Tutup' : 'Close' }}
          </button>
        </div>
        <div class="credential-modal__body">
          <img
            :src="activeSample.src"
            :alt="locale.value === 'bm'
              ? `Sampel sijil SKM ${activeSample.titleBm} dengan data dummy`
              : `Sample SKM certificate for ${activeSample.titleEn} with dummy data`"
            width="1176"
            height="888"
            draggable="false"
            @contextmenu.prevent
          />
          <p class="programme-note mt-3">
            {{ locale.value === 'bm'
              ? 'Ini sampel dengan data dummy untuk rujukan. Ia bukan sijil pelajar sebenar. Untuk pengesahan, hubungi JPK dengan kod pusat L02145 atau datang ke pejabat kami.'
              : 'This is a sample with dummy data for reference. It is not a real student certificate. To verify, contact JPK with centre code L02145 or visit our office.' }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>




