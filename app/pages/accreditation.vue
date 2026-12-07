<script setup>
const t = inject('t')
const locale = inject('locale')
const viewer = ref({ open: false, src: '' })
const asset = useAsset()

useSeoMeta({
  title: 'Accreditation | Merit Skills Academy',
  description:
    'JPK, HRD Corp, PTPK and partner accreditation documents for Merit Skills Academy, JPK Centre L02145, Skudai, Johor.',
})

function openViewer(cert){
  if(cert && cert.img && !cert.noDisplay){
    // open the first-page image (thumbnail full-size) instead of the PDF to avoid exposing the PDF URL
    viewer.value.open = true
    viewer.value.src = asset(cert.img)
  }
}

function closeViewer(){
  viewer.value.open = false
  viewer.value.src = ''
}

const publicAccreditations = computed(() => accreditations.filter((cert) => !cert.noDisplay))

const onKeydown = (event) => {
  if (event.key === 'Escape') closeViewer()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

watch(
  () => viewer.value.open,
  (open) => {
    if (process.client) {
      document.body.style.overflow = open ? 'hidden' : ''
    }
  },
)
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
    pdf: '/resources/accreditation/01 - JPK - SLaPB/Sijil Pentauliahan MT - T3.pdf',
    img: '/images/accreditation/blurred/01 - Sijil Pentauliahan MT - T3.jpg'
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
    // This is an approval letter (PPA-PPT) — use the provided approval-letter thumbnail
    pdf: '/resources/accreditation/04 - JPK - PPA-PPT/Surat Kelulusan Pentauliahan--PPA-PPT-IT-L3.pdf',
    img: '/images/accreditation/blurred/02 - Surat Kelulusan Pentauliahan--PPA-PPT-IT-L3.jpg'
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
    pdf: '/resources/accreditation/02 - HRDCORP/TP_Certificate_613352T(HRDF)-2026.pdf',
    img: '/images/accreditation/blurred/02 - TP_Certificate_613352T(HRDF)-2026.jpg'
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
    pdf: '/resources/accreditation/03 - PTPK/PTPK - 2028.pdf',
    img: '/images/accreditation/blurred/03 - PTPK - 2028.jpg'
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
    pdf: '/resources/accreditation/05 - CompTIA/CompTIA-PartnerCertificate-2025.pdf',
    img: '/images/accreditation/blurred/05 - CompTIA-PartnerCertificate-2025.jpg',
    imgAlign: 'left'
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
    pdf: '/resources/accreditation/06 - FeMAC/FeMAC-2025.pdf',
    img: '/images/accreditation/blurred/06 - FeMAC-2025.jpg'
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
    pdf: '/resources/accreditation/07 - SMECorp/SMECorp-PMKS-Cert-2027.pdf',
    img: '/images/accreditation/blurred/07 - SMECorp-PMKS-Cert-2027.jpg'
  },
  {
    title: 'MSC Status Certificate',
    subtitle: 'Malaysia Digital Economy Corporation (MSC)',
    code: '',
    desc: 'MSC status certificate (digital economy / MSC recognition).',
    pdf: '/resources/accreditation/09 - MSC/MSC-Cert.jpg',
    // this one already has an image file in resources (~images)
    img: '/images/accreditation/blurred/09 - MSC-Cert.jpg'
  },
  {
    title: 'Company Registration (SSM) — No Display',
    subtitle: 'Companies Commission of Malaysia (SSM)',
    code: '613352-T',
    desc: 'Company registration document. Marked as No Display per privacy/operational policy.',
    noDisplay: true,
    restrictionLabel: 'P&C',
    img: '/images/accreditation/00 - SSM.png'
  },
  {
    title: 'Local Licences (MBIP)',
    subtitle: 'Local Council / Licences',
    code: '',
    desc: 'Local council / licence documents (not for public display).',
    noDisplay: true,
    restrictionLabel: 'No preview',
    img: '/images/accreditation/08 - MBIP - 2026.jpg'
  },
  {
    title: 'Ministry of Finance Document (MOF) — No Display',
    subtitle: 'Ministry of Finance',
    code: '',
    desc: 'Finance ministry document; marked No Display per policy.',
    noDisplay: true,
    restrictionLabel: 'No preview',
    img: '/images/accreditation/08 - MOF - 2028.png'
  }
]
</script>
<template>
  <div>
    <AppPageHero
      :eyebrow="t('accreditation')"
      :title="locale.value === 'bm' ? 'Diiktiraf. Boleh disahkan.' : 'Recognised. Verifiable.'"
      :lede="locale.value === 'bm'
        ? 'Merit Skills Academy ialah Pusat Bertauliah JPK L02145. Dokumen di bawah menunjukkan skop pentauliahan dan pengiktirafan rakan kongsi kami.'
        : 'Merit Skills Academy is JPK Accredited Centre L02145. The documents below show our accreditation scope and partner recognitions.'"
      image="/images/site/heroes/accreditation.webp"
      :image-alt="locale.value === 'bm' ? 'Bilik sumber dengan rak buku dan meja belajar' : 'A resource room with bookshelves and study tables'"
      :cta-label="locale.value === 'bm' ? 'Minta salinan disahkan' : 'Request a verified copy'"
      cta-href="mailto:operation@merit.edu.my?subject=Accreditation%20verification%20request"
    />

    <section class="section section--tight">
      <div class="site-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">{{ locale.value === 'bm' ? 'Dokumen' : 'Documents' }}</p>
            <h2 class="section-title">{{ locale.value === 'bm' ? 'Yang kami pegang.' : 'What we hold.' }}</h2>
          </div>
          <p class="lede">
            {{ locale.value === 'bm'
              ? 'Pratonton menunjukkan halaman pertama dokumen. Salinan penuh tersedia atas permintaan untuk pengesahan.'
              : 'Previews show the first page of each document. Full copies are available on request for verification.' }}
          </p>
        </div>

        <div class="credential-grid">
          <article v-for="cert in publicAccreditations" :key="cert.title" class="credential">
            <div class="credential__image">
              <img
                v-if="cert.img"
                :src="asset(cert.img)"
                :alt="cert.title"
                loading="lazy"
                width="1000"
                height="1415"
                @contextmenu.prevent
              />
            </div>
            <div>
              <p class="credential__issuer">{{ cert.subtitle }}</p>
              <h3 class="credential__title">{{ cert.title }}</h3>
              <p v-if="cert.code" class="credential__code">{{ cert.code }}</p>
              <p class="credential__summary">
                {{ locale.value === 'bm' ? cert.bmSummary || cert.desc : cert.enSummary || cert.desc }}
              </p>
              <button v-if="cert.img" type="button" class="credential__link" @click="openViewer(cert)">
                {{ locale.value === 'bm' ? 'Lihat pratonton kabur' : 'View blurred preview' }}
              </button>
            </div>
          </article>
        </div>

        <p class="programme-note">
          {{ locale.value === 'bm'
            ? 'Pratonton halaman pertama dikaburkan untuk privasi. Salinan yang disahkan tersedia atas permintaan untuk pengesahan.'
            : 'First-page previews are blurred for privacy. A verified copy is available on request for verification.' }}
        </p>
        <p class="programme-note">
          {{ locale.value === 'bm'
            ? 'Dokumen pendaftaran syarikat (SSM), lesen pihak berkuasa tempatan (MBIP) dan Kementerian Kewangan tersedia atas permintaan untuk pengesahan. Dokumen tersebut tidak diterbitkan di sini.'
            : 'Company registration (SSM), local council licences (MBIP) and Ministry of Finance documents are available on request for verification. They are not published here.' }}
        </p>
      </div>
    </section>

    <div
      v-if="viewer.open"
      class="credential-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Document preview"
      @click.self="closeViewer"
    >
      <div class="credential-modal__panel">
        <div class="credential-modal__head">
          <span>{{ locale.value === 'bm' ? 'Pratonton dokumen' : 'Document preview' }}</span>
          <button type="button" class="btn btn--ghost" @click="closeViewer">
            {{ locale.value === 'bm' ? 'Tutup' : 'Close' }}
          </button>
        </div>
        <div class="credential-modal__body">
          <img :src="viewer.src" :alt="locale.value === 'bm' ? 'Pratonton dokumen kabur' : 'Blurred document preview'" @contextmenu.prevent />
          <p class="programme-note mt-3">
            {{ locale.value === 'bm'
              ? 'Ini pratonton kabur untuk awam. Untuk salinan yang disahkan, hubungi operation@merit.edu.my.'
              : 'This is a blurred public preview. For a verified copy, contact operation@merit.edu.my.' }}
          </p>
          <a href="mailto:operation@merit.edu.my?subject=Accreditation%20verification%20request" class="btn btn--ghost mt-3">
            {{ locale.value === 'bm' ? 'Minta salinan disahkan' : 'Request a verified copy' }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>




