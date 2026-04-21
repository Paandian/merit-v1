<script setup>
const t = inject('t')
const locale = inject('locale')
const viewer = ref({ open: false, src: '' })

function openViewer(cert){
  if(cert && cert.img && !cert.noDisplay){
    // open the first-page image (thumbnail full-size) instead of the PDF to avoid exposing the PDF URL
    viewer.value.open = true
    viewer.value.src = cert.img
  }
}

function closeViewer(){
  viewer.value.open = false
  viewer.value.src = ''
}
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
    img: '/images/accreditation/01 - Sijil Pentauliahan MT - T3.png'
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
    img: '/images/accreditation/02 - Surat Kelulusan Pentauliahan--PPA-PPT-IT-L3.png'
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
    img: '/images/accreditation/02 - TP_Certificate_613352T(HRDF)-2026.png'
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
    img: '/images/accreditation/03 - PTPK - 2028.png'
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
    img: '/images/accreditation/05 - CompTIA-PartnerCertificate-2025.png',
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
    img: '/images/accreditation/06 - FeMAC-2025.png'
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
    img: '/images/accreditation/07 - SMECorp-PMKS-Cert-2027.png'
  },
  {
    title: 'MSC Status Certificate',
    subtitle: 'Malaysia Digital Economy Corporation (MSC)',
    code: '',
    desc: 'MSC status certificate (digital economy / MSC recognition).',
    pdf: '/resources/accreditation/09 - MSC/MSC-Cert.jpg',
    // this one already has an image file in resources (~images)
    img: '/images/accreditation/09 - MSC-Cert.png'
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
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-16">
        <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-4">{{ t('accreditation') }}</h1>
        <p class="text-gray-500 dark:text-gray-400">Our center is recognized by national and international bodies for educational excellence.</p>
      </div>

      <!-- Vision & Mission -->
      <div class="grid md:grid-cols-2 gap-8 mb-12">
        <div class="p-8 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800">
          <h2 class="text-2xl font-bold text-merit-blue dark:text-white mb-3">{{ t('visionTitle') }}</h2>
          <p class="text-gray-600 dark:text-gray-400">{{ t('visionText') }}</p>
        </div>
        <div class="p-8 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800">
          <h2 class="text-2xl font-bold text-merit-blue dark:text-white mb-3">{{ t('missionTitle') }}</h2>
          <p class="text-gray-600 dark:text-gray-400">{{ t('missionText') }}</p>
        </div>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-12">
        <div v-for="cert in accreditations" :key="cert.title" class="bg-gray-50 dark:bg-slate-900 rounded-[2.5rem] p-10 border border-gray-100 dark:border-slate-800 shadow-xl group hover:border-merit-orange transition-all">
          <div class="flex flex-col md:flex-row gap-8 items-center">
            <div class="w-48 h-64 bg-gray-200 dark:bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 font-bold text-center p-0 border-2 border-dashed border-gray-300 dark:border-slate-700 overflow-hidden">
              <img v-if="cert.img && cert.img !== ''" :src="cert.img" :alt="cert.title" class="w-full h-full object-cover" :style="cert.imgAlign === 'left' ? { objectPosition: 'left center' } : {}" @contextmenu.prevent loading="lazy" width="192" height="256" />
              <div v-else class="p-4">{{ cert.img }}</div>
            </div>
            <div class="flex-1">
              <div class="text-merit-orange font-bold text-sm uppercase tracking-widest mb-2">{{ cert.subtitle }}</div>
              <h2 class="text-2xl font-bold text-merit-blue dark:text-white mb-2">{{ cert.title }}</h2>
              <div class="inline-block px-3 py-1 bg-merit-blue/10 dark:bg-blue-900/30 text-merit-blue dark:text-blue-400 text-xs font-bold rounded-full mb-4">
                {{ cert.code }}
              </div>
              <p class="text-gray-500 dark:text-gray-400 leading-relaxed">
                {{ locale.value === 'bm' ? cert.bmSummary || cert.desc : cert.enSummary || cert.desc }}
              </p>
              <div class="mt-4 flex items-center gap-4">
                <button v-if="cert.img && !cert.noDisplay" @click.prevent="openViewer(cert)" class="text-merit-blue font-semibold hover:underline">Preview</button>
                <span v-else-if="cert.noDisplay" class="text-sm text-gray-400 italic">{{ cert.restrictionLabel || 'No preview available' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

  <!-- PDF Viewer Modal -->
  <div v-if="viewer.open" class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
    <div class="bg-white dark:bg-slate-900 rounded-lg w-full max-w-4xl h-[80vh] overflow-hidden">
      <div class="p-4 flex justify-between items-center border-b border-gray-100 dark:border-slate-800">
        <div class="font-bold">Preview</div>
        <button @click="closeViewer" class="text-gray-600 dark:text-gray-300">Close</button>
      </div>
      <div class="h-[calc(100%-56px)] flex items-center justify-center bg-gray-50 dark:bg-slate-900">
        <!-- show the PNG image (first page) to avoid exposing direct PDF in iframe -->
        <div class="max-h-full max-w-full p-4">
          <img :src="viewer.src" class="max-h-[78vh] max-w-full object-contain" @contextmenu.prevent />
        </div>
      </div>
    </div>
  </div>
    </div>
  </div>
</template>
